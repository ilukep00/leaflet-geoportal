import L from "leaflet";
import "./styles.css";

var map = L.map("map").setView([40, 37], 3);

var osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 13,
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

var world_countries = L.tileLayer
  .wms("http://localhost:8080/geoserver/mapa_mundi/wms?", {
    layers: "pg_paises_mundo",
    styles: "pg_paises_mundo_estilo",
    format: "image/png",
    transparent: true,
  })
  .addTo(map);

var world_cities = L.tileLayer
  .wms("http://localhost:8080/geoserver/mapa_mundi/wms?", {
    layers: "pg_ciudades_mundo",
    format: "image/png",
    transparent: true,
  })
  .addTo(map);

const baseLayers = {
  'Open Street Map': osm
}

const overlayLayers = {
  'World Countries': world_countries,
  'World Cities': world_cities
}

L.control.layers(baseLayers, overlayLayers).addTo(map)

// <se:SvgParameter name="fill-opacity">0.75</se:SvgParameter>


