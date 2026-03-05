var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PROVINCEASS_1 = new ol.format.GeoJSON();
var features_PROVINCEASS_1 = format_PROVINCEASS_1.readFeatures(json_PROVINCEASS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROVINCEASS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROVINCEASS_1.addFeatures(features_PROVINCEASS_1);
var lyr_PROVINCEASS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROVINCEASS_1, 
                style: style_PROVINCEASS_1,
                popuplayertitle: 'PROVINCE ASS',
                interactive: false,
    title: 'PROVINCE ASS<br />\
    <img src="styles/legend/PROVINCEASS_1_0.png" /> 70036 - 235771<br />\
    <img src="styles/legend/PROVINCEASS_1_1.png" /> 235771 - 401507<br />\
    <img src="styles/legend/PROVINCEASS_1_2.png" /> 401507 - 567242<br />\
    <img src="styles/legend/PROVINCEASS_1_3.png" /> 567242 - 732978<br />\
    <img src="styles/legend/PROVINCEASS_1_4.png" /> 732978 - 898713<br />\
    <img src="styles/legend/PROVINCEASS_1_5.png" /> 898713 - 1064448<br />\
    <img src="styles/legend/PROVINCEASS_1_6.png" /> 1064448 - 1230184<br />\
    <img src="styles/legend/PROVINCEASS_1_7.png" /> 1230184 - 1395919<br />\
    <img src="styles/legend/PROVINCEASS_1_8.png" /> 1395919 - 1561655<br />\
    <img src="styles/legend/PROVINCEASS_1_9.png" /> 1561655 - 1727390<br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_PROVINCEASS_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_PROVINCEASS_1];
lyr_PROVINCEASS_1.set('fieldAliases', {'COUNTRY': 'COUNTRY', 'NAME_2': 'NAME_2', 'POP2006_PO': 'POP2006_PO', });
lyr_PROVINCEASS_1.set('fieldImages', {'COUNTRY': 'TextEdit', 'NAME_2': 'TextEdit', 'POP2006_PO': 'TextEdit', });
lyr_PROVINCEASS_1.set('fieldLabels', {'COUNTRY': 'hidden field', 'NAME_2': 'inline label - always visible', 'POP2006_PO': 'inline label - always visible', });
lyr_PROVINCEASS_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});