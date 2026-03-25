var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});
var format_kecamatan_0 = new ol.format.GeoJSON();
var features_kecamatan_0 = format_kecamatan_0.readFeatures(json_kecamatan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_kecamatan_0.addFeatures(features_kecamatan_0);var lyr_kecamatan_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_kecamatan_0, 
                style: style_kecamatan_0,
                title: '<img src="styles/legend/kecamatan_0.png" /> kecamatan'
            });var format_alunalun_1 = new ol.format.GeoJSON();
var features_alunalun_1 = format_alunalun_1.readFeatures(json_alunalun_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_alunalun_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_alunalun_1.addFeatures(features_alunalun_1);var lyr_alunalun_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_alunalun_1, 
                style: style_alunalun_1,
                title: '<img src="styles/legend/alunalun_1.png" /> alun-alun'
            });

lyr_kecamatan_0.setVisible(true);lyr_alunalun_1.setVisible(true);
var layersList = [baseLayer,lyr_kecamatan_0,lyr_alunalun_1];
lyr_kecamatan_0.set('fieldAliases', {'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'ANAD_': 'ANAD_', 'ANAD_ID': 'ANAD_ID', 'KODE_UNSUR': 'KODE_UNSUR', 'KELURAHAN': 'KELURAHAN', 'KECAMATAN': 'KECAMATAN', 'KABUPATEN': 'KABUPATEN', 'PROVINSI': 'PROVINSI', 'SOURCETHM': 'SOURCETHM', 'HECTARES': 'HECTARES', });
lyr_alunalun_1.set('fieldAliases', {'id': 'id', 'nama lokasi': 'nama lokasi', 'latitude': 'latitude', 'longitude': 'longitude', 'informasi lainnya': 'informasi lainnya', });
lyr_kecamatan_0.set('fieldImages', {'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'ANAD_': 'TextEdit', 'ANAD_ID': 'TextEdit', 'KODE_UNSUR': 'TextEdit', 'KELURAHAN': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KABUPATEN': 'TextEdit', 'PROVINSI': 'TextEdit', 'SOURCETHM': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_alunalun_1.set('fieldImages', {'id': 'TextEdit', 'nama lokasi': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'informasi lainnya': 'TextEdit', });
lyr_kecamatan_0.set('fieldLabels', {'AREA': 'no label', 'PERIMETER': 'no label', 'ANAD_': 'no label', 'ANAD_ID': 'no label', 'KODE_UNSUR': 'no label', 'KELURAHAN': 'no label', 'KECAMATAN': 'no label', 'KABUPATEN': 'no label', 'PROVINSI': 'no label', 'SOURCETHM': 'no label', 'HECTARES': 'no label', });
lyr_alunalun_1.set('fieldLabels', {'id': 'no label', 'nama lokasi': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'informasi lainnya': 'no label', });
lyr_alunalun_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});