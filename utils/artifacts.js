async function attachArtifacts(page, testInfo) {
    const screenshot = await page.screenshot();
    await testInfo.attach('screenshot', {
      body: screenshot,
      contentType: 'image/png'
    });
  
    if (testInfo.video) {
      await testInfo.attach('video', {
        path: testInfo.video,
        contentType: 'video/webm'
      });
    }
  }
  
  module.exports = { attachArtifacts };