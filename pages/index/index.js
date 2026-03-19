// pages/index/index.js
const app = getApp()
const nanobanana = require('../../utils/nanobanana')

Page({
  data: {
    prompt: '',
    sizeOptions: ['512x512', '768x768', '1024x1024', '1024x768', '768x1024'],
    sizeIndex: 2,
    styleOptions: ['写实', '动漫', '油画', '水彩', '像素风', '3D 渲染'],
    styleIndex: 0,
    loading: false,
    historyList: []
  },

  onLoad() {
    this.loadHistory()
    this.loadApiKey()
  },

  loadApiKey() {
    wx.getStorage({
      key: 'nanobanana_api_key',
      success: (res) => {
        app.globalData.apiKey = res.data
      },
      fail: () => {
        // 如果没有存储 key，提示用户输入
        this.promptApiKey()
      }
    })
  },

  promptApiKey() {
    wx.showModal({
      title: '配置 API Key',
      editable: true,
      placeholderText: '请输入 NanoBanana API Key',
      success: (res) => {
        if (res.confirm && res.content) {
          wx.setStorage({
            key: 'nanobanana_api_key',
            data: res.content
          })
          app.globalData.apiKey = res.content
        }
      }
    })
  },

  onPromptInput(e) {
    this.setData({
      prompt: e.detail.value
    })
  },

  onSizeChange(e) {
    this.setData({
      sizeIndex: parseInt(e.detail.value)
    })
  },

  onStyleChange(e) {
    this.setData({
      styleIndex: parseInt(e.detail.value)
    })
  },

  async generateImage() {
    const { prompt, sizeIndex, sizeOptions, styleIndex, styleOptions, loading } = this.data

    if (!prompt.trim()) {
      wx.showToast({
        title: '请输入描述提示词',
        icon: 'none'
      })
      return
    }

    if (!app.globalData.apiKey) {
      this.promptApiKey()
      return
    }

    if (loading) return

    const size = sizeOptions[sizeIndex]
    const style = styleOptions[styleIndex]
    const fullPrompt = `${style}风格，${prompt}`

    this.setData({ loading: true })

    try {
      const result = await nanobanana.generateImage({
        prompt: fullPrompt,
        size: size
      })

      console.log('生成成功:', result)

      // 保存历史记录
      this.saveToHistory({
        id: Date.now(),
        prompt: fullPrompt,
        imageUrl: result.imageUrl,
        thumbUrl: result.imageUrl,
        createdAt: new Date().toISOString()
      })

      // 跳转到结果页
      wx.navigateTo({
        url: `/pages/result/result?imageUrl=${encodeURIComponent(result.imageUrl)}&prompt=${encodeURIComponent(fullPrompt)}`
      })

      wx.showToast({
        title: '生成成功',
        icon: 'success'
      })
    } catch (error) {
      console.error('生成失败:', error)
      wx.showModal({
        title: '生成失败',
        content: error.message || '请稍后重试',
        showCancel: false
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  saveToHistory(item) {
    const history = this.data.historyList
    history.unshift(item)
    if (history.length > 10) {
      history.pop()
    }
    this.setData({ historyList: history })
    wx.setStorage({
      key: 'image_history',
      data: history
    })
  },

  loadHistory() {
    wx.getStorage({
      key: 'image_history',
      success: (res) => {
        this.setData({
          historyList: res.data || []
        })
      }
    })
  },

  viewHistory(e) {
    const item = e.currentTarget.dataset.item
    wx.navigateTo({
      url: `/pages/result/result?imageUrl=${encodeURIComponent(item.imageUrl)}&prompt=${encodeURIComponent(item.prompt)}`
    })
  }
})
