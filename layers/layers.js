var wms_layers = [];


        var lyr_SatelliteGoogle_0 = new ol.layer.Tile({
            'title': 'Satellite ©Google',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_NeutreCarto_1 = new ol.layer.Tile({
            'title': 'Neutre ©Carto',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}.png?key=cb1_3usm_1_0d7e153a37374395c55bee13'
            })
        });
// var format_Diversitrsidentielle_2 = new ol.format.GeoJSON();
// var features_Diversitrsidentielle_2 = format_Diversitrsidentielle_2.readFeatures(json_Diversitrsidentielle_2, 
//             {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
// var jsonSource_Diversitrsidentielle_2 = new ol.source.Vector({
//     attributions: ' ',
// });
// jsonSource_Diversitrsidentielle_2.addFeatures(features_Diversitrsidentielle_2);
var lyr_Diversitrsidentielle_2 = new ol.layer.Vector({
                declutter: false,
                source:new ol.source.Vector(), 
                style: style_Diversitrsidentielle_2,
                popuplayertitle: 'Diversité résidentielle',
                interactive: false,
    title: 'Diversité résidentielle<br />\
    <img src="styles/legend/Diversitrsidentielle_2_0.png" /> Sans logement<br />\
    <img src="styles/legend/Diversitrsidentielle_2_1.png" /> Diversité optimale (≥ 20% toute taille)<br />\
    <img src="styles/legend/Diversitrsidentielle_2_2.png" /> Manque de grands logements (3+ ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_2_3.png" /> Manque de logements moyens (2 ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_2_4.png" /> Manque de petits logements (0-1 ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_2_5.png" /> Majoritairement petits logements (manque 2 et 3+ ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_2_6.png" /> Majoritairement moyens logements (manque 0-1 et 3+ ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_2_7.png" /> Majoritairement grands logements (manque 0-1 et 2 ch.)<br />' });
// var format_Tauxdemnageslocataires_3 = new ol.format.GeoJSON();
// var features_Tauxdemnageslocataires_3 = format_Tauxdemnageslocataires_3.readFeatures(json_Tauxdemnageslocataires_3, 
//             {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
// var jsonSource_Tauxdemnageslocataires_3 = new ol.source.Vector({
//     attributions: ' ',
// });
// jsonSource_Tauxdemnageslocataires_3.addFeatures(features_Tauxdemnageslocataires_3);
var lyr_Tauxdemnageslocataires_3 = new ol.layer.Vector({
                declutter: false,
                source:new ol.source.Vector(), 
                style: style_Tauxdemnageslocataires_3,
                popuplayertitle: 'Taux de ménages locataires',
                interactive: false,
    title: 'Taux de ménages locataires<br />\
    <img src="styles/legend/Tauxdemnageslocataires_3_0.png" /> Aucun logement<br />\
    <img src="styles/legend/Tauxdemnageslocataires_3_1.png" /> 0 - 10<br />\
    <img src="styles/legend/Tauxdemnageslocataires_3_2.png" /> 10 - 20<br />\
    <img src="styles/legend/Tauxdemnageslocataires_3_3.png" /> 20 - 30<br />\
    <img src="styles/legend/Tauxdemnageslocataires_3_4.png" /> 30 - 40<br />\
    <img src="styles/legend/Tauxdemnageslocataires_3_5.png" /> 40-50<br />\
    <img src="styles/legend/Tauxdemnageslocataires_3_6.png" /> 50 - 100<br />' });
// var format_Scoredestinations_4 = new ol.format.GeoJSON();
// var features_Scoredestinations_4 = format_Scoredestinations_4.readFeatures(json_Scoredestinations_4, 
//             {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
// var jsonSource_Scoredestinations_4 = new ol.source.Vector({
//     attributions: ' ',
// });
// jsonSource_Scoredestinations_4.addFeatures(features_Scoredestinations_4);
var lyr_Scoredestinations_4 = new ol.layer.Vector({
                declutter: false,
                source:new ol.source.Vector(), 
                style: style_Scoredestinations_4,
                popuplayertitle: 'Score destinations',
                interactive: false,
    title: 'Score destinations<br />\
    <img src="styles/legend/Scoredestinations_4_0.png" /> Faible (0-55)<br />\
    <img src="styles/legend/Scoredestinations_4_1.png" /> Moyen (55-80)<br />\
    <img src="styles/legend/Scoredestinations_4_2.png" /> Élevé (81-100)<br />\
    <img src="styles/legend/Scoredestinations_4_3.png" /> Optimal (100)<br />\
    <img src="styles/legend/Scoredestinations_4_4.png" /> Sans logement<br />' });
// var format_Tauxmarchabilit_5 = new ol.format.GeoJSON();
// var features_Tauxmarchabilit_5 = format_Tauxmarchabilit_5.readFeatures(json_Tauxmarchabilit_5, 
//             {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
// var jsonSource_Tauxmarchabilit_5 = new ol.source.Vector({
//     attributions: ' ',
// });
// jsonSource_Tauxmarchabilit_5.addFeatures(features_Tauxmarchabilit_5);
var lyr_Tauxmarchabilit_5 = new ol.layer.Vector({
                declutter: false,
                source:new ol.source.Vector(), 
                style: style_Tauxmarchabilit_5,
                popuplayertitle: 'Taux marchabilité',
                interactive: false,
    title: 'Taux marchabilité<br />\
    <img src="styles/legend/Tauxmarchabilit_5_0.png" /> Très faible (0 - 25)<br />\
    <img src="styles/legend/Tauxmarchabilit_5_1.png" /> Faible (25 - 50)<br />\
    <img src="styles/legend/Tauxmarchabilit_5_2.png" /> Moyen (50 - 70)<br />\
    <img src="styles/legend/Tauxmarchabilit_5_3.png" /> Bon (70 - 90)<br />\
    <img src="styles/legend/Tauxmarchabilit_5_4.png" /> Optimal (90 - 100)<br />\
    <img src="styles/legend/Tauxmarchabilit_5_5.png" /> Aucune donnée<br />' });
// var format_Profilsdtaills_6 = new ol.format.GeoJSON();
// var features_Profilsdtaills_6 = format_Profilsdtaills_6.readFeatures(json_Profilsdtaills_6, 
//             {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
// var jsonSource_Profilsdtaills_6 = new ol.source.Vector({
//     attributions: ' ',
// });
// jsonSource_Profilsdtaills_6.addFeatures(features_Profilsdtaills_6);
var lyr_Profilsdtaills_6 = new ol.layer.Vector({
                declutter: false,
                source:new ol.source.Vector(), 
                style: style_Profilsdtaills_6,
                popuplayertitle: 'Profils détaillés',
                interactive: true,
    title: 'Profils détaillés<br />\
    <img src="styles/legend/Profilsdtaills_6_0.png" /> 1 - Optimal<br />\
    <img src="styles/legend/Profilsdtaills_6_1.png" /> 2a - Bon - force destinations<br />\
    <img src="styles/legend/Profilsdtaills_6_2.png" /> 2b - Bon - force marchabilité<br />\
    <img src="styles/legend/Profilsdtaills_6_3.png" /> 3a - Moyen - force habitation<br />\
    <img src="styles/legend/Profilsdtaills_6_4.png" /> 3b - Moyen - force marchabilité<br />\
    <img src="styles/legend/Profilsdtaills_6_5.png" /> 3c - Moyen - force destinations<br />\
    <img src="styles/legend/Profilsdtaills_6_6.png" /> 4a - Faible - force habitation<br />\
    <img src="styles/legend/Profilsdtaills_6_7.png" /> 4b - Faible<br />\
    <img src="styles/legend/Profilsdtaills_6_8.png" /> 4c - Très faible<br />\
    <img src="styles/legend/Profilsdtaills_6_9.png" /> 0 - Hors catégorie<br />' });
var format_Profilsparent_7 = new ol.format.GeoJSON();
var features_Profilsparent_7 = format_Profilsparent_7.readFeatures(json_Profilsparent_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Profilsparent_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Profilsparent_7.addFeatures(features_Profilsparent_7);
var lyr_Profilsparent_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Profilsparent_7, 
                style: style_Profilsparent_7,
                popuplayertitle: 'Profils «parent»',
                interactive: true,
    title: 'Profils «parent»<br />\
    <img src="styles/legend/Profilsparent_7_0.png" /> Optimal<br />\
    <img src="styles/legend/Profilsparent_7_1.png" /> Bon<br />\
    <img src="styles/legend/Profilsparent_7_2.png" /> Moyen<br />\
    <img src="styles/legend/Profilsparent_7_3.png" /> Faible<br />\
    <img src="styles/legend/Profilsparent_7_4.png" /> Hors profil (sans logement)<br />' });
var lyr_Masquesanslogements_8 = new ol.layer.Vector({
                declutter: false,
                source:new ol.source.Vector(), 
                style: style_Masquesanslogements_8,
                popuplayertitle: 'Masque sans logements',
                interactive: false,
    title: 'Masque sans logements<br />\
    <img src="styles/legend/Masquesanslogements_8_0.png" /> Hors profil (sans logement)<br />' });
var format_Primtresdurbanisation_9 = new ol.format.GeoJSON();
var features_Primtresdurbanisation_9 = format_Primtresdurbanisation_9.readFeatures(json_Primtresdurbanisation_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Primtresdurbanisation_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Primtresdurbanisation_9.addFeatures(features_Primtresdurbanisation_9);
var lyr_Primtresdurbanisation_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Primtresdurbanisation_9, 
                style: style_Primtresdurbanisation_9,
                popuplayertitle: 'Périmètres d\'urbanisation',
                interactive: false,
                title: '<img src="styles/legend/Primtresdurbanisation_9.png" /> Périmètres d\'urbanisation'
            });
var format_ReseaudemarcheMandres_10 = new ol.format.GeoJSON();
var features_ReseaudemarcheMandres_10 = format_ReseaudemarcheMandres_10.readFeatures(json_ReseaudemarcheMandres_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReseaudemarcheMandres_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReseaudemarcheMandres_10.addFeatures(features_ReseaudemarcheMandres_10);
var lyr_ReseaudemarcheMandres_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReseaudemarcheMandres_10, 
                style: style_ReseaudemarcheMandres_10,
                popuplayertitle: 'Reseau de marche (Méandres)',
                interactive: false,
                title: '<img src="styles/legend/ReseaudemarcheMandres_10.png" /> Reseau de marche (Méandres)'
            });
var group_Rfrentiels = new ol.layer.Group({
                                layers: [lyr_Masquesanslogements_8,lyr_Primtresdurbanisation_9,lyr_ReseaudemarcheMandres_10,],
                                fold: 'open',
                                title: 'Référentiels'});
var group_Profils = new ol.layer.Group({
                                layers: [lyr_Profilsdtaills_6,lyr_Profilsparent_7,],
                                fold: 'open',
                                title: 'Profils'});
var group_Mobilit = new ol.layer.Group({
                                layers: [lyr_Tauxmarchabilit_5,],
                                fold: 'close',
                                title: 'Mobilité'});
var group_Destinations = new ol.layer.Group({
                                layers: [lyr_Scoredestinations_4,],
                                fold: 'close',
                                title: 'Destinations'});
var group_Habitation = new ol.layer.Group({
                                layers: [lyr_Diversitrsidentielle_2,lyr_Tauxdemnageslocataires_3,],
                                fold: 'close',
                                title: 'Habitation'});
var group_Fondsdecarte = new ol.layer.Group({
                                layers: [lyr_SatelliteGoogle_0,lyr_NeutreCarto_1,],
                                fold: 'close',
                                title: 'Fonds de carte'});

lyr_SatelliteGoogle_0.setVisible(true);lyr_NeutreCarto_1.setVisible(true);lyr_Diversitrsidentielle_2.setVisible(false);lyr_Tauxdemnageslocataires_3.setVisible(false);lyr_Scoredestinations_4.setVisible(false);lyr_Tauxmarchabilit_5.setVisible(false);lyr_Profilsdtaills_6.setVisible(false);lyr_Profilsparent_7.setVisible(true);lyr_Masquesanslogements_8.setVisible(false);lyr_Primtresdurbanisation_9.setVisible(true);lyr_ReseaudemarcheMandres_10.setVisible(false);
var layersList = [group_Fondsdecarte,group_Habitation,group_Destinations,group_Mobilit,group_Profils,group_Rfrentiels];
lyr_Diversitrsidentielle_2.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profils parents', 'profils_detailles': 'profils_detailles', 'class_march_combine': 'class_march_combine', 'class_destinations': 'class_destinations', 'class_habitation_combine': 'class_habitation_combine', 'Mob_taux-marchabilite_class': 'Mob_taux-marchabilite_class', 'taux_voies_march_800m': 'taux_voies_march_800m', 'taux_voies_march_400m': 'taux_voies_march_400m', 'taux_voies_march_combine': 'taux_voies_march_combine', 'DES_score': 'DES_score', 'Hab_diversite_class': 'Hab_diversite_class', 'Hab_locataire_class': 'Hab_locataire_class', 'tx_0_1_chmbr': 'tx_0_1_chmbr', 'tx_2_chmbr': 'tx_2_chmbr', 'tx_3p_chmbr': 'tx_3p_chmbr', 'tx_locataire': 'tx_locataire', 'somme_logements': 'somme_logements', });
lyr_Tauxdemnageslocataires_3.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profils parents', 'profils_detailles': 'profils_detailles', 'class_march_combine': 'class_march_combine', 'class_destinations': 'class_destinations', 'class_habitation_combine': 'class_habitation_combine', 'Mob_taux-marchabilite_class': 'Mob_taux-marchabilite_class', 'taux_voies_march_800m': 'taux_voies_march_800m', 'taux_voies_march_400m': 'taux_voies_march_400m', 'taux_voies_march_combine': 'taux_voies_march_combine', 'DES_score': 'DES_score', 'Hab_diversite_class': 'Hab_diversite_class', 'Hab_locataire_class': 'Hab_locataire_class', 'tx_0_1_chmbr': 'tx_0_1_chmbr', 'tx_2_chmbr': 'tx_2_chmbr', 'tx_3p_chmbr': 'tx_3p_chmbr', 'tx_locataire': 'tx_locataire', 'somme_logements': 'somme_logements', });
lyr_Scoredestinations_4.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profils parents', 'profils_detailles': 'profils_detailles', 'class_march_combine': 'class_march_combine', 'class_destinations': 'class_destinations', 'class_habitation_combine': 'class_habitation_combine', 'Mob_taux-marchabilite_class': 'Mob_taux-marchabilite_class', 'taux_voies_march_800m': 'taux_voies_march_800m', 'taux_voies_march_400m': 'taux_voies_march_400m', 'taux_voies_march_combine': 'taux_voies_march_combine', 'DES_score': 'DES_score', 'Hab_diversite_class': 'Hab_diversite_class', 'Hab_locataire_class': 'Hab_locataire_class', 'tx_0_1_chmbr': 'tx_0_1_chmbr', 'tx_2_chmbr': 'tx_2_chmbr', 'tx_3p_chmbr': 'tx_3p_chmbr', 'tx_locataire': 'tx_locataire', 'somme_logements': 'somme_logements', });
lyr_Tauxmarchabilit_5.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profils parents', 'profils_detailles': 'profils_detailles', 'class_march_combine': 'class_march_combine', 'class_destinations': 'class_destinations', 'class_habitation_combine': 'class_habitation_combine', 'Mob_taux-marchabilite_class': 'Mob_taux-marchabilite_class', 'taux_voies_march_800m': 'taux_voies_march_800m', 'taux_voies_march_400m': 'taux_voies_march_400m', 'taux_voies_march_combine': 'taux_voies_march_combine', 'DES_score': 'DES_score', 'Hab_diversite_class': 'Hab_diversite_class', 'Hab_locataire_class': 'Hab_locataire_class', 'tx_0_1_chmbr': 'tx_0_1_chmbr', 'tx_2_chmbr': 'tx_2_chmbr', 'tx_3p_chmbr': 'tx_3p_chmbr', 'tx_locataire': 'tx_locataire', 'somme_logements': 'somme_logements', });
lyr_Profilsdtaills_6.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profils parents', 'profils_detailles': 'profils_detailles', 'class_march_combine': 'class_march_combine', 'class_destinations': 'class_destinations', 'class_habitation_combine': 'class_habitation_combine', 'Mob_taux-marchabilite_class': 'Mob_taux-marchabilite_class', 'taux_voies_march_800m': 'taux_voies_march_800m', 'taux_voies_march_400m': 'taux_voies_march_400m', 'taux_voies_march_combine': 'taux_voies_march_combine', 'DES_score': 'DES_score', 'Hab_diversite_class': 'Hab_diversite_class', 'Hab_locataire_class': 'Hab_locataire_class', 'tx_0_1_chmbr': 'tx_0_1_chmbr', 'tx_2_chmbr': 'tx_2_chmbr', 'tx_3p_chmbr': 'tx_3p_chmbr', 'tx_locataire': 'tx_locataire', 'somme_logements': 'somme_logements', });
lyr_Profilsparent_7.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'Mob_taux-marchabilite_class': 'Taux de voirie marchable 400+800', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', });
lyr_Masquesanslogements_8.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'Mob_taux-marchabilite_class': 'Taux de voirie marchable 400+800', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', });
lyr_Primtresdurbanisation_9.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'fid_aqcart': 'fid_aqcart', 'idlimmun': 'idlimmun', 'version': 'version', 'codemun': 'codemun', 'nommun': 'nommun', 'type': 'type', 'codemrc': 'codemrc', 'nommrc': 'nommrc', 'codereg': 'codereg', 'nomreg': 'nomreg', 'nomcommet': 'nomcommet', 'nommuncomp': 'nommuncomp', 'shape_leng': 'shape_leng', 'fid_perime': 'fid_perime', 'identifian': 'identifian', 'theme_prov': 'theme_prov', 'code_terri': 'code_terri', 'shape_le_1': 'shape_le_1', 'shape_le_2': 'shape_le_2', 'shape_area': 'shape_area', 'secteur': 'secteur', });
lyr_ReseaudemarcheMandres_10.set('fieldAliases', {'fid': 'fid', 'meandres': 'meandres', });
lyr_Diversitrsidentielle_2.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'Mob_taux-marchabilite_class': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', });
lyr_Tauxdemnageslocataires_3.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'Mob_taux-marchabilite_class': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', });
lyr_Scoredestinations_4.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'Mob_taux-marchabilite_class': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', });
lyr_Tauxmarchabilit_5.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'Mob_taux-marchabilite_class': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', });
lyr_Profilsdtaills_6.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'Range', 'class_habitation_combine': 'Range', 'Mob_taux-marchabilite_class': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', });
lyr_Profilsparent_7.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'Hidden', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'Mob_taux-marchabilite_class': 'Hidden', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', });
lyr_Masquesanslogements_8.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'Hidden', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'Mob_taux-marchabilite_class': 'Hidden', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', });
lyr_Primtresdurbanisation_9.set('fieldImages', {'fid': 'TextEdit', 'id': 'Range', 'fid_aqcart': 'TextEdit', 'idlimmun': 'TextEdit', 'version': 'TextEdit', 'codemun': 'TextEdit', 'nommun': 'TextEdit', 'type': 'TextEdit', 'codemrc': 'TextEdit', 'nommrc': 'TextEdit', 'codereg': 'TextEdit', 'nomreg': 'TextEdit', 'nomcommet': 'TextEdit', 'nommuncomp': 'TextEdit', 'shape_leng': 'TextEdit', 'fid_perime': 'TextEdit', 'identifian': 'TextEdit', 'theme_prov': 'TextEdit', 'code_terri': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_le_2': 'TextEdit', 'shape_area': 'TextEdit', 'secteur': 'TextEdit', });
lyr_ReseaudemarcheMandres_10.set('fieldImages', {'fid': 'TextEdit', 'meandres': 'Range', });
lyr_Diversitrsidentielle_2.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'Mob_taux-marchabilite_class': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', });
lyr_Tauxdemnageslocataires_3.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'Mob_taux-marchabilite_class': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', });
lyr_Scoredestinations_4.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'Mob_taux-marchabilite_class': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', });
lyr_Tauxmarchabilit_5.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'Mob_taux-marchabilite_class': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', });
lyr_Profilsdtaills_6.set('fieldLabels', {'fid': 'hidden field', 'GRID_ID': 'hidden field', 'Profils parents': 'inline label - visible with data', 'profils_detailles': 'inline label - visible with data', 'class_march_combine': 'inline label - visible with data', 'class_destinations': 'inline label - visible with data', 'class_habitation_combine': 'inline label - visible with data', 'Mob_taux-marchabilite_class': 'hidden field', 'taux_voies_march_800m': 'hidden field', 'taux_voies_march_400m': 'hidden field', 'taux_voies_march_combine': 'hidden field', 'DES_score': 'hidden field', 'Hab_diversite_class': 'hidden field', 'Hab_locataire_class': 'hidden field', 'tx_0_1_chmbr': 'hidden field', 'tx_2_chmbr': 'hidden field', 'tx_3p_chmbr': 'hidden field', 'tx_locataire': 'hidden field', 'somme_logements': 'hidden field', });
lyr_Profilsparent_7.set('fieldLabels', {'fid': 'hidden field', 'Profils parents': 'inline label - visible with data', 'profils_detailles': 'inline label - visible with data', 'class_march_combine': 'inline label - visible with data', 'class_destinations': 'inline label - visible with data', 'class_habitation_combine': 'inline label - visible with data', 'taux_voies_march_800m': 'hidden field', 'taux_voies_march_400m': 'hidden field', 'taux_voies_march_combine': 'hidden field', 'DES_score': 'hidden field', 'Hab_diversite_class': 'hidden field', 'Hab_locataire_class': 'hidden field', 'tx_0_1_chmbr': 'hidden field', 'tx_2_chmbr': 'hidden field', 'tx_3p_chmbr': 'hidden field', 'tx_locataire': 'hidden field', 'somme_logements': 'hidden field', });
lyr_Masquesanslogements_8.set('fieldLabels', {'fid': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', });
lyr_Primtresdurbanisation_9.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'fid_aqcart': 'no label', 'idlimmun': 'no label', 'version': 'no label', 'codemun': 'no label', 'nommun': 'no label', 'type': 'no label', 'codemrc': 'no label', 'nommrc': 'no label', 'codereg': 'no label', 'nomreg': 'no label', 'nomcommet': 'no label', 'nommuncomp': 'no label', 'shape_leng': 'no label', 'fid_perime': 'no label', 'identifian': 'no label', 'theme_prov': 'no label', 'code_terri': 'no label', 'shape_le_1': 'no label', 'shape_le_2': 'no label', 'shape_area': 'no label', 'secteur': 'no label', });
lyr_ReseaudemarcheMandres_10.set('fieldLabels', {'fid': 'no label', 'meandres': 'no label', });
lyr_ReseaudemarcheMandres_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});