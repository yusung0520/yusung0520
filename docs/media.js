// The original file link still works with JavaScript disabled.
if (document.querySelector('.zoom') && window.HTMLDialogElement) {
  const viewer = document.createElement('dialog')
  viewer.setAttribute('aria-labelledby', 'image-label')
  viewer.innerHTML = '<div><span id="image-label"></span><a target="_blank" rel="noopener">원본 보기</a><button type="button">닫기</button></div><img alt="">'
  document.body.append(viewer)
  const image = viewer.querySelector('img')
  viewer.querySelector('button').onclick = () => viewer.close()
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close()
  }
  for (const link of document.querySelectorAll('.zoom')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      image.src = link.href
      image.alt = link.querySelector('img').alt
      viewer.querySelector('span').textContent = image.alt
      viewer.querySelector('a').href = link.href
      viewer.showModal()
    })
  }
}
