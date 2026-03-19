/**
 * NanoBanana AI 图片生成 API 调用模块
 * 文档参考：https://api.nanobanana.com/docs
 */

const app = getApp()

// API 配置
const API_BASE_URL = 'https://api.nanobanana.com/v1'
const TIMEOUT = 60000 // 60 秒超时

/**
 * 生成图片
 * @param {Object} options - 生成选项
 * @param {string} options.prompt - 提示词
 * @param {string} options.size - 图片尺寸 (e.g., '1024x1024')
 * @param {number} options.n - 生成数量，默认 1
 * @returns {Promise<Object>} 生成结果
 */
function generateImage(options) {
  const { prompt, size = '1024x1024', n = 1 } = options
  const apiKey = app.globalData.apiKey

  return new Promise((resolve, reject) => {
    if (!apiKey) {
      reject(new Error('请先配置 API Key'))
      return
    }

    // 解析尺寸
    const [width, height] = size.split('x').map(Number)

    wx.request({
      url: `${API_BASE_URL}/images/generations`,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      data: {
        model: 'nanobanana-v1',
        prompt: prompt,
        n: n,
        size: size,
        width: width,
        height: height
      },
      timeout: TIMEOUT,
      success: (res) => {
        if (res.statusCode === 200) {
          const result = res.data
          if (result.data && result.data[0] && result.data[0].url) {
            resolve({
              imageUrl: result.data[0].url,
              createdAt: result.created,
              model: result.model
            })
          } else {
            reject(new Error('返回数据格式异常'))
          }
        } else if (res.statusCode === 401) {
          reject(new Error('API Key 无效，请检查配置'))
        } else if (res.statusCode === 429) {
          reject(new Error('请求过于频繁，请稍后重试'))
        } else if (res.statusCode >= 500) {
          reject(new Error('服务器错误，请稍后重试'))
        } else {
          reject(new Error(res.data.message || `请求失败：${res.statusCode}`))
        }
      },
      fail: (err) => {
        console.error('API 请求失败:', err)
        if (err.errMsg && err.errMsg.includes('timeout')) {
          reject(new Error('请求超时，图片生成可能需要较长时间'))
        } else if (err.errMsg && err.errMsg.includes('fail')) {
          reject(new Error('网络错误，请检查网络连接'))
        } else {
          reject(new Error('请求失败，请稍后重试'))
        }
      }
    })
  })
}

/**
 * 查询生成任务状态
 * @param {string} taskId - 任务 ID
 * @returns {Promise<Object>} 任务状态
 */
function queryTaskStatus(taskId) {
  const apiKey = app.globalData.apiKey

  return new Promise((resolve, reject) => {
    if (!apiKey) {
      reject(new Error('请先配置 API Key'))
      return
    }

    wx.request({
      url: `${API_BASE_URL}/tasks/${taskId}`,
      method: 'GET',
      header: {
        'Authorization': `Bearer ${apiKey}`
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data)
        } else {
          reject(new Error(`查询失败：${res.statusCode}`))
        }
      },
      fail: (err) => {
        reject(new Error('网络错误'))
      }
    })
  })
}

/**
 * 验证 API Key
 * @returns {Promise<boolean>} 是否有效
 */
function validateApiKey() {
  const apiKey = app.globalData.apiKey

  return new Promise((resolve) => {
    if (!apiKey) {
      resolve(false)
      return
    }

    wx.request({
      url: `${API_BASE_URL}/user/credits`,
      method: 'GET',
      header: {
        'Authorization': `Bearer ${apiKey}`
      },
      success: (res) => {
        resolve(res.statusCode === 200)
      },
      fail: () => {
        resolve(false)
      }
    })
  })
}

module.exports = {
  generateImage,
  queryTaskStatus,
  validateApiKey,
  API_BASE_URL
}
