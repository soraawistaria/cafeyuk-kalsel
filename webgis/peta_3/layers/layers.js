var wms_layers = [];

var format_count_0 = new ol.format.GeoJSON();
var features_count_0 = format_count_0.readFeatures(json_count_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_count_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_count_0.addFeatures(features_count_0);
var lyr_count_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_count_0, 
                style: style_count_0,
                popuplayertitle: 'count',
                interactive: true,
    title: 'count<br />\
    <img src="styles/legend/count_0_0.png" /> 0 - 5<br />\
    <img src="styles/legend/count_0_1.png" /> 5 - 10<br />\
    <img src="styles/legend/count_0_2.png" /> 10 - 15<br />\
    <img src="styles/legend/count_0_3.png" /> 15 - 20<br />\
    <img src="styles/legend/count_0_4.png" /> 20 - 25<br />\
    <img src="styles/legend/count_0_5.png" /> 25 - 30<br />\
    <img src="styles/legend/count_0_6.png" /> 30 - 35<br />\
    <img src="styles/legend/count_0_7.png" /> 35 - 36<br />' });
var format_batas_kecamatan_1 = new ol.format.GeoJSON();
var features_batas_kecamatan_1 = format_batas_kecamatan_1.readFeatures(json_batas_kecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_kecamatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_kecamatan_1.addFeatures(features_batas_kecamatan_1);
var lyr_batas_kecamatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_kecamatan_1, 
                style: style_batas_kecamatan_1,
                popuplayertitle: 'batas_kecamatan',
                interactive: true,
                title: '<img src="styles/legend/batas_kecamatan_1.png" /> batas_kecamatan'
            });
var format_batas_kota_2 = new ol.format.GeoJSON();
var features_batas_kota_2 = format_batas_kota_2.readFeatures(json_batas_kota_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_kota_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_kota_2.addFeatures(features_batas_kota_2);
var lyr_batas_kota_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_kota_2, 
                style: style_batas_kota_2,
                popuplayertitle: 'batas_kota',
                interactive: true,
                title: '<img src="styles/legend/batas_kota_2.png" /> batas_kota'
            });
var format_peta3_3 = new ol.format.GeoJSON();
var features_peta3_3 = format_peta3_3.readFeatures(json_peta3_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_peta3_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_peta3_3.addFeatures(features_peta3_3);
var lyr_peta3_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_peta3_3, 
                style: style_peta3_3,
                popuplayertitle: 'peta3',
                interactive: true,
    title: 'peta3<br />\
    <img src="styles/legend/peta3_3_0.png" /> 0 - 92<br />\
    <img src="styles/legend/peta3_3_1.png" /> 92 - 269<br />\
    <img src="styles/legend/peta3_3_2.png" /> 269 - 635<br />\
    <img src="styles/legend/peta3_3_3.png" /> 635 - 1445<br />\
    <img src="styles/legend/peta3_3_4.png" /> 1445 - 2193<br />' });

lyr_count_0.setVisible(true);lyr_batas_kecamatan_1.setVisible(true);lyr_batas_kota_2.setVisible(true);lyr_peta3_3.setVisible(true);
var layersList = [lyr_count_0,lyr_batas_kecamatan_1,lyr_batas_kota_2,lyr_peta3_3];
lyr_count_0.set('fieldAliases', {'fid': 'fid', 'GID_4': 'GID_4', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'GID_3': 'GID_3', 'NAME_3': 'NAME_3', 'NAME_4': 'NAME_4', 'VARNAME_4': 'VARNAME_4', 'TYPE_4': 'TYPE_4', 'ENGTYPE_4': 'ENGTYPE_4', 'CC_4': 'CC_4', 'NUMPOINTS': 'NUMPOINTS', });
lyr_batas_kecamatan_1.set('fieldAliases', {'GID_3': 'GID_3', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'NL_NAME_2': 'NL_NAME_2', 'NAME_3': 'NAME_3', 'VARNAME_3': 'VARNAME_3', 'NL_NAME_3': 'NL_NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'CC_3': 'CC_3', 'HASC_3': 'HASC_3', });
lyr_batas_kota_2.set('fieldAliases', {'GID_2': 'GID_2', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'NAME_2': 'NAME_2', 'VARNAME_2': 'VARNAME_2', 'NL_NAME_2': 'NL_NAME_2', 'TYPE_2': 'TYPE_2', 'ENGTYPE_2': 'ENGTYPE_2', 'CC_2': 'CC_2', 'HASC_2': 'HASC_2', });
lyr_peta3_3.set('fieldAliases', {'place_id': 'place_id', 'title': 'title', 'category': 'category', 'address': 'address', 'latitude': 'latitude', 'longitude': 'longitude', 'open_hours': 'open_hours', 'popular_times': 'popular_times', 'review_count': 'review_count', 'review_rating': 'review_rating', 'peak_day': 'peak_day', 'peak_hour': 'peak_hour', 'harga_min': 'harga_min', 'harga_max': 'harga_max', 'ketersediaan_wifi': 'ketersediaan_wifi', 'link_social_media': 'link_social_media', 'link_sumber': 'link_sumber', 'catatan': 'catatan', 'kota_kabupaten': 'kota_kabupaten', });
lyr_count_0.set('fieldImages', {'fid': 'TextEdit', 'GID_4': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'GID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'NAME_4': 'TextEdit', 'VARNAME_4': 'TextEdit', 'TYPE_4': 'TextEdit', 'ENGTYPE_4': 'TextEdit', 'CC_4': 'TextEdit', 'NUMPOINTS': 'TextEdit', });
lyr_batas_kecamatan_1.set('fieldImages', {'GID_3': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'NAME_3': 'TextEdit', 'VARNAME_3': 'TextEdit', 'NL_NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'CC_3': 'TextEdit', 'HASC_3': 'TextEdit', });
lyr_batas_kota_2.set('fieldImages', {'GID_2': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'NAME_2': 'TextEdit', 'VARNAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'TYPE_2': 'TextEdit', 'ENGTYPE_2': 'TextEdit', 'CC_2': 'TextEdit', 'HASC_2': 'TextEdit', });
lyr_peta3_3.set('fieldImages', {'place_id': 'TextEdit', 'title': 'TextEdit', 'category': 'TextEdit', 'address': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'open_hours': 'TextEdit', 'popular_times': 'TextEdit', 'review_count': 'Range', 'review_rating': 'TextEdit', 'peak_day': 'TextEdit', 'peak_hour': 'Range', 'harga_min': 'TextEdit', 'harga_max': 'TextEdit', 'ketersediaan_wifi': 'TextEdit', 'link_social_media': 'TextEdit', 'link_sumber': 'TextEdit', 'catatan': 'TextEdit', 'kota_kabupaten': 'TextEdit', });
lyr_count_0.set('fieldLabels', {'fid': 'no label', 'GID_4': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'GID_3': 'no label', 'NAME_3': 'no label', 'NAME_4': 'no label', 'VARNAME_4': 'no label', 'TYPE_4': 'no label', 'ENGTYPE_4': 'no label', 'CC_4': 'no label', 'NUMPOINTS': 'no label', });
lyr_batas_kecamatan_1.set('fieldLabels', {'GID_3': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'NL_NAME_2': 'no label', 'NAME_3': 'no label', 'VARNAME_3': 'no label', 'NL_NAME_3': 'no label', 'TYPE_3': 'no label', 'ENGTYPE_3': 'no label', 'CC_3': 'no label', 'HASC_3': 'no label', });
lyr_batas_kota_2.set('fieldLabels', {'GID_2': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'NAME_2': 'no label', 'VARNAME_2': 'no label', 'NL_NAME_2': 'no label', 'TYPE_2': 'no label', 'ENGTYPE_2': 'no label', 'CC_2': 'no label', 'HASC_2': 'no label', });
lyr_peta3_3.set('fieldLabels', {'place_id': 'no label', 'title': 'inline label - always visible', 'category': 'inline label - always visible', 'address': 'inline label - always visible', 'latitude': 'no label', 'longitude': 'no label', 'open_hours': 'inline label - always visible', 'popular_times': 'no label', 'review_count': 'no label', 'review_rating': 'inline label - always visible', 'peak_day': 'no label', 'peak_hour': 'no label', 'harga_min': 'inline label - always visible', 'harga_max': 'inline label - always visible', 'ketersediaan_wifi': 'inline label - always visible', 'link_social_media': 'inline label - always visible', 'link_sumber': 'inline label - always visible', 'catatan': 'inline label - always visible', 'kota_kabupaten': 'no label', });
lyr_peta3_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});