import {
  media,
  origin249,
  index248,
  label248,
  title,
  $,
  all,
  play,
  img,
} from './shared.js'
export function viewer(context = {}) {
  const { gallery, selectShot, choose } = context
  const links = all('.chap a')
  const active = $('.chap [aria-current]')
  active.parentElement.scrollLeft = Math.max(
    0,
    active.offsetLeft - links[0].offsetLeft - 10,
  )
  {
    const observer = new ResizeObserver((entries) => {
      // The mobile hint changes the observed height. Write after layout delivery.
      requestAnimationFrame(() => {
        for (const { target: el } of entries)
          el.classList.toggle('wide249', el.scrollWidth > el.clientWidth + 1)
      })
    })
    for (const el of document.querySelectorAll('.wrap243')) observer.observe(el)
  }
  const dialog = $('dialog'),
    view = $('#viewer')
  let sequence248 = [],
    position248 = 0,
    from248 = null,
    touch248 = null
  const tools248 = document.createElement('div')
  tools248.id = 'tools248'
  dialog.append(tools248)
  dialog.setAttribute('aria-labelledby', 'viewTitle248')
  $('.bar span').id = 'viewTitle248'
  function stop248() {
    const v = view.querySelector('video')
    if (v) {
      v.pause()
      v.removeAttribute('src')
      v.load()
    }
    view.replaceChildren()
  }
  function paint248(n) {
    stop248()
    position248 = n
    const [id, title] = sequence248[n],
      row = index248.get(id)
    const video = id.startsWith('V')
    if (from248?.closest('#selected')) {
      selectShot(n)
      from248 = $('#selected button')
    }
    $('.bar span').textContent = title
    const node = document.createElement(video ? 'video' : 'img')
    if (video) {
      node.controls = true
      node.playsInline = true
      node.autoplay = true
      if (row) node.poster = row[4]
    } else node.alt = title
    node.onerror = () => {
      if (node.isConnected) view.innerHTML = '<p>未能打开这项素材。</p>'
    }
    node.src =
      (video ? document.documentElement.dataset.videoOrigin || '' : '') +
      media[id]
    view.append(node)
    const inLibrary = from248?.closest('#archive')
    const series =
      inLibrary &&
      context.groups().find((g) => g.length > 1 && g.some((r) => r[0] === id))
    const source = row
      ? origin249[id] || label248(row[3])
      : id.startsWith('step245')
        ? '机制测试'
        : ''
    $('#info248').textContent =
      source +
      (series
        ? '　组内 ' + (series.indexOf(row) + 1) + ' / ' + series.length
        : '')
    $('#counter248').textContent = n + 1 + ' / ' + sequence248.length
    $('#original248').hidden = video
    if (!video) $('#original248').href = media[id]
    for (const btn of all('#tools248 button'))
      btn.disabled = sequence248.length < 2
  }
  function move248(delta) {
    if (sequence248.length > 1)
      paint248((position248 + delta + sequence248.length) % sequence248.length)
  }
  function open248(b) {
    from248 = b
    const id = b.dataset.src
    if (id) {
      tools248.hidden = false
      if (b.closest('#archive'))
        sequence248 = context.order().map(([k, c, t]) => [k, t])
      else if (b.closest('#selected'))
        sequence248 = gallery.map(([k, t]) => [k, t])
      else {
        const parent = b.closest('.unit') || b.closest('section') || b
        sequence248 = [...parent.querySelectorAll('button[data-src]')]
          .filter((el) => el === b || el.getClientRects().length)
          .map((el) => [el.dataset.src, el.getAttribute('aria-label')])
        if (!sequence248.length)
          sequence248 = [[id, b.getAttribute('aria-label')]]
      }
      tools248.innerHTML =
        '<div id="info248"></div><div class="turn248"><button aria-label="上一项">←</button><span id="counter248" aria-live="polite"></span><button aria-label="下一项">→</button></div><a id="original248" target="_blank" rel="noopener">查看原图 ↗</a>'
      const [prev, next] = all('#tools248 button')
      prev.onclick = () => move248(-1)
      next.onclick = () => move248(1)
      paint248(sequence248.findIndex((r) => r[0] === id))
    }
    dialog.showModal()
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b || b.closest('dialog')) return
    if (b.dataset.step)
      return selectShot(context.current() + Number(b.dataset.step))
    if (b.dataset.set) return choose(b.dataset.set, Number(b.dataset.i))
    if (b.hasAttribute('data-shot')) return selectShot(+b.dataset.shot)
    if (b.dataset.src) open248(b)
  })
  $('.bar button').onclick = () => dialog.close()
  dialog.onclick = (e) => {
    if (e.target === dialog || e.target.tagName === 'IMG') dialog.close()
  }
  dialog.onclose = () => {
    if (dialog.open) return
    stop248()
    sequence248 = []
    touch248 = null
    from248?.focus({ preventScroll: true })
    from248 = null
  }
  dialog.addEventListener(
    'touchstart',
    (e) => {
      touch248 = e.touches.length === 1 ? e.touches[0] : null
    },
    { passive: true },
  )
  dialog.addEventListener('touchcancel', () => (touch248 = null))
  dialog.addEventListener(
    'touchend',
    (e) => {
      if (!touch248) return
      const end = e.changedTouches[0],
        dx = end.clientX - touch248.clientX,
        dy = end.clientY - touch248.clientY
      const startY = touch248.clientY
      touch248 = null
      if (
        e.target.tagName === 'VIDEO' &&
        startY > e.target.getBoundingClientRect().bottom - 52
      )
        return
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6)
        move248(dx < 0 ? 1 : -1)
    },
    { passive: true },
  )
  document.addEventListener('keydown', (e) => {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      !['ArrowLeft', 'ArrowRight'].includes(e.key)
    )
      return
    const delta = e.key === 'ArrowRight' ? 1 : -1
    if (dialog.open) {
      if (e.target.tagName === 'VIDEO') return
      e.preventDefault()
      move248(delta)
    } else if ($('#overview')) {
      e.preventDefault()
      selectShot(context.current() + delta)
    }
  })
  addEventListener('hashchange', () => {
    if (dialog.open) dialog.close()
  })

  document.addEventListener(
    'play',
    (e) =>
      all('video').forEach((v) => {
        if (v !== e.target) v.pause()
      }),
    true,
  )
}
