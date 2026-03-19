App({
  onLaunch() {
    console.log('AI 图片生成小程序启动')
  },
  globalData: {
    apiKey: '', // 请在此配置或从 storage 获取
    nanobananaApiUrl: 'https://api.nanobanana.com/v1'
  }
})
