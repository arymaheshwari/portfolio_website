export function onRequest(context) {
  const hostname = new URL(context.request.url).hostname
  if (hostname === 'jia.arymaheshwari.com' || hostname === 'jiakesaria.arymaheshwari.com') {
    return Response.redirect('https://jiakesaria.com', 302)
  }
  return context.next()
}
