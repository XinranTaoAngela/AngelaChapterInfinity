export interface MapCamera { zoom: number; x: number; y: number }
export interface MapPoint { x: number; y: number }
export const MAP_WIDTH = 1000
export const MAP_HEIGHT = 470
export const MIN_ZOOM = 1
export const MAX_ZOOM = 5
export const INITIAL_CAMERA: MapCamera = { zoom: 1, x: 0, y: 0 }

export function constrainCamera(camera: MapCamera): MapCamera {
  const zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, camera.zoom))
  return { zoom, x: Math.max(MAP_WIDTH * (1 - zoom), Math.min(0, camera.x)), y: Math.max(MAP_HEIGHT * (1 - zoom), Math.min(0, camera.y)) }
}

export function zoomCameraAt(camera: MapCamera, zoom: number, point: MapPoint): MapCamera {
  const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom))
  const ratio = nextZoom / camera.zoom
  return constrainCamera({ zoom: nextZoom, x: point.x - (point.x - camera.x) * ratio, y: point.y - (point.y - camera.y) * ratio })
}
