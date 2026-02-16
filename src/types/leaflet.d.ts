/* eslint-disable @typescript-eslint/no-explicit-any */

interface LMap {
  fitBounds(bounds: any, options?: any): LMap;
  panTo(latlng: [number, number], options?: any): LMap;
  setView(latlng: [number, number], zoom: number): LMap;
  remove(): LMap;
}

interface LTileLayer {
  addTo(map: LMap): LTileLayer;
}

interface LDivIcon {}

interface LMarker {
  addTo(map: LMap): LMarker;
  bindPopup(content: string, options?: any): LMarker;
  openPopup(): LMarker;
  closePopup(): LMarker;
  setIcon(icon: LDivIcon): LMarker;
  on(event: string, handler: () => void): LMarker;
}

interface LLatLngBounds {
  pad(ratio: number): LLatLngBounds;
}

interface LFeatureGroup {
  getBounds(): LLatLngBounds;
}

interface LStatic {
  map(element: HTMLElement, options?: any): LMap;
  tileLayer(url: string, options?: any): LTileLayer;
  marker(latlng: [number, number], options?: any): LMarker;
  divIcon(options?: any): LDivIcon;
  featureGroup(layers: LMarker[]): LFeatureGroup;
}

interface Window {
  L?: LStatic;
}
