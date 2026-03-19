// pages/result/result.js
const app = getApp()

Page({
  data: {
    imageUrl: '',
    prompt: '',
    imageLoaded: false
  },

  onLoad(options) {
    this.setData({
      imageUrl: decodeURIComponent(options.imageUrl || ''),
      prompt: decodeURIComponent(options.prompt || '')
    })
  },

  goBack() {
    wx.navigateBack()
  },

  onImageLoad() {
    this.setData({ imageLoaded: true })
  },

  onImageError() {
    wx.showToast({
      title: '图片加载失败',
      icon: 'none'
    })
  },

  async saveImage() {
    const { imageUrl } = this.data

    wx.showLoading({ title: '保存中...' })

    try {
      // 下载图片到本地
      const downloadResult = await wx.downloadFile({
        url: imageUrl,
        filePath: `${wx.env.USER_DATA_PATH}/generated_image.jpg`
      })

      if (downloadResult.statusCode === 200) {
        // 保存到相册
        await wx.saveImageToPhotosAlbum({
          filePath: downloadResult.filePath
        })

        wx.hideLoading()
        wx.showToast({
          title: '保存成功',
          icon: 'success'
        })
      } else {
        throw new Error('下载失败')
      }
    } catch (error) {
      wx.hideLoading()
      console.error('保存失败:', error)
      wx.showModal({
        title: '保存失败',
        content: '请检查权限设置后重试',
        showCancel: false
      })
    }
  },

  shareImage() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  onShareAppMessage() {
    const { prompt } = this.data
    return {
      title: `AI 生成：${prompt}`,
      path: '/pages/index/index'
    }
  },

  onShareTimeline() {
    const { prompt } = this.data
    return {
      title: `AI 图片生成 - ${prompt}`,
      query: `prompt=${encodeURIComponent(prompt)}`
    }
  }
})
