import { handleEdgeAssetRequest } from '../edge/seoEdgeHandler'

interface PagesEnv {
  PRODUCTION_HOSTNAME?: string
}

interface PagesContext {
  request: Request
  env: PagesEnv
  next: () => Promise<Response>
}

export async function onRequest(context: PagesContext): Promise<Response> {
  return handleEdgeAssetRequest(
    context.request,
    context.env.PRODUCTION_HOSTNAME,
    () => context.next(),
  )
}
