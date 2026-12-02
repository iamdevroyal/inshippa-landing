import { handleEdgeAssetRequest } from '../edge/seoEdgeHandler'

interface AssetsBinding {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>
}

interface Env {
  ASSETS: AssetsBinding
  PRODUCTION_HOSTNAME?: string
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    return handleEdgeAssetRequest(request, env.PRODUCTION_HOSTNAME, (req) => env.ASSETS.fetch(req))
  },
}
