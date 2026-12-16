var wms_layers = [];


        var lyr_FondneutreCarto_0 = new ol.layer.Tile({
            'title': 'Fond neutre © Carto',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}.png?key=cb1_3usm_1_0d7e153a37374395c55bee13'
            })
        });

        var lyr_SatelliteGoogle_1 = new ol.layer.Tile({
            'title': 'Satellite © Google',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Densitrsidentielle_2 = new ol.format.GeoJSON();
var features_Densitrsidentielle_2 = format_Densitrsidentielle_2.readFeatures(json_Densitrsidentielle_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Densitrsidentielle_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Densitrsidentielle_2.addFeatures(features_Densitrsidentielle_2);
var lyr_Densitrsidentielle_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Densitrsidentielle_2, 
                style: style_Densitrsidentielle_2,
                popuplayertitle: 'Densité résidentielle',
                interactive: false,
    title: 'Densité résidentielle<br />\
    <img src="styles/legend/Densitrsidentielle_2_0.png" /> 0<br />\
    <img src="styles/legend/Densitrsidentielle_2_1.png" /> 1 - 10<br />\
    <img src="styles/legend/Densitrsidentielle_2_2.png" /> 10 - 15<br />\
    <img src="styles/legend/Densitrsidentielle_2_3.png" /> 15 - 20<br />\
    <img src="styles/legend/Densitrsidentielle_2_4.png" /> 20 - 25<br />\
    <img src="styles/legend/Densitrsidentielle_2_5.png" /> 25 - 30<br />\
    <img src="styles/legend/Densitrsidentielle_2_6.png" /> 30 - 60<br />\
    <img src="styles/legend/Densitrsidentielle_2_7.png" /> 60 - 90<br />\
    <img src="styles/legend/Densitrsidentielle_2_8.png" /> 90 - 120<br />\
    <img src="styles/legend/Densitrsidentielle_2_9.png" /> > 120<br />' });
var format_IndicededfavorisationComRTS_3 = new ol.format.GeoJSON();
var features_IndicededfavorisationComRTS_3 = format_IndicededfavorisationComRTS_3.readFeatures(json_IndicededfavorisationComRTS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IndicededfavorisationComRTS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IndicededfavorisationComRTS_3.addFeatures(features_IndicededfavorisationComRTS_3);
var lyr_IndicededfavorisationComRTS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IndicededfavorisationComRTS_3, 
                style: style_IndicededfavorisationComRTS_3,
                popuplayertitle: 'Indice de défavorisation (ComRTS)',
                interactive: false,
    title: 'Indice de défavorisation (ComRTS)<br />\
    <img src="styles/legend/IndicededfavorisationComRTS_3_0.png" /> AD matériellement et socialement très favorisées<br />\
    <img src="styles/legend/IndicededfavorisationComRTS_3_1.png" /> AD moyennes<br />\
    <img src="styles/legend/IndicededfavorisationComRTS_3_2.png" /> AD socialement très défavorisées<br />\
    <img src="styles/legend/IndicededfavorisationComRTS_3_3.png" /> AD matériellement très défavorisées<br />\
    <img src="styles/legend/IndicededfavorisationComRTS_3_4.png" /> AD matériellement et socialement très défavorisées<br />\
    <img src="styles/legend/IndicededfavorisationComRTS_3_5.png" /> AD sans indice<br />' });
var format_Superficieduplusgrandparcfrais400m_4 = new ol.format.GeoJSON();
var features_Superficieduplusgrandparcfrais400m_4 = format_Superficieduplusgrandparcfrais400m_4.readFeatures(json_Superficieduplusgrandparcfrais400m_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Superficieduplusgrandparcfrais400m_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Superficieduplusgrandparcfrais400m_4.addFeatures(features_Superficieduplusgrandparcfrais400m_4);
var lyr_Superficieduplusgrandparcfrais400m_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Superficieduplusgrandparcfrais400m_4, 
                style: style_Superficieduplusgrandparcfrais400m_4,
                popuplayertitle: 'Superficie du plus grand parc «frais» à 400m',
                interactive: false,
    title: 'Superficie du plus grand parc «frais» à 400m<br />\
    <img src="styles/legend/Superficieduplusgrandparcfrais400m_4_0.png" /> aucun parc à 400m<br />\
    <img src="styles/legend/Superficieduplusgrandparcfrais400m_4_1.png" /> moins de 250 m2<br />\
    <img src="styles/legend/Superficieduplusgrandparcfrais400m_4_2.png" /> 250 - 500 m2<br />\
    <img src="styles/legend/Superficieduplusgrandparcfrais400m_4_3.png" /> 500 - 1500 m2<br />\
    <img src="styles/legend/Superficieduplusgrandparcfrais400m_4_4.png" /> plus de 1500 m2<br />' });
var format_Partdesuperficieenlotdechaleur_5 = new ol.format.GeoJSON();
var features_Partdesuperficieenlotdechaleur_5 = format_Partdesuperficieenlotdechaleur_5.readFeatures(json_Partdesuperficieenlotdechaleur_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Partdesuperficieenlotdechaleur_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Partdesuperficieenlotdechaleur_5.addFeatures(features_Partdesuperficieenlotdechaleur_5);
var lyr_Partdesuperficieenlotdechaleur_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Partdesuperficieenlotdechaleur_5, 
                style: style_Partdesuperficieenlotdechaleur_5,
                popuplayertitle: 'Part de superficie en îlot de chaleur',
                interactive: false,
    title: 'Part de superficie en îlot de chaleur<br />\
    <img src="styles/legend/Partdesuperficieenlotdechaleur_5_0.png" /> 0 - 30 %<br />\
    <img src="styles/legend/Partdesuperficieenlotdechaleur_5_1.png" /> 30 - 50 %<br />\
    <img src="styles/legend/Partdesuperficieenlotdechaleur_5_2.png" /> 50 - 70 %<br />\
    <img src="styles/legend/Partdesuperficieenlotdechaleur_5_3.png" /> 70 - 100 %<br />' });
var format_Diversitrsidentielle_6 = new ol.format.GeoJSON();
var features_Diversitrsidentielle_6 = format_Diversitrsidentielle_6.readFeatures(json_Diversitrsidentielle_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Diversitrsidentielle_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Diversitrsidentielle_6.addFeatures(features_Diversitrsidentielle_6);
var lyr_Diversitrsidentielle_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Diversitrsidentielle_6, 
                style: style_Diversitrsidentielle_6,
                popuplayertitle: 'Diversité résidentielle',
                interactive: false,
    title: 'Diversité résidentielle<br />\
    <img src="styles/legend/Diversitrsidentielle_6_0.png" /> Sans logement<br />\
    <img src="styles/legend/Diversitrsidentielle_6_1.png" /> Diversité optimale (≥ 20% toute taille)<br />\
    <img src="styles/legend/Diversitrsidentielle_6_2.png" /> Manque de grands logements (3+ ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_6_3.png" /> Manque de logements moyens (2 ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_6_4.png" /> Manque de petits logements (0-1 ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_6_5.png" /> Majoritairement petits logements (manque 2 et 3+ ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_6_6.png" /> Majoritairement moyens logements (manque 0-1 et 3+ ch.)<br />\
    <img src="styles/legend/Diversitrsidentielle_6_7.png" /> Majoritairement grands logements (manque 0-1 et 2 ch.)<br />' });
var format_Tauxdemnageslocataires_7 = new ol.format.GeoJSON();
var features_Tauxdemnageslocataires_7 = format_Tauxdemnageslocataires_7.readFeatures(json_Tauxdemnageslocataires_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tauxdemnageslocataires_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tauxdemnageslocataires_7.addFeatures(features_Tauxdemnageslocataires_7);
var lyr_Tauxdemnageslocataires_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tauxdemnageslocataires_7, 
                style: style_Tauxdemnageslocataires_7,
                popuplayertitle: 'Taux de ménages locataires',
                interactive: false,
    title: 'Taux de ménages locataires<br />\
    <img src="styles/legend/Tauxdemnageslocataires_7_0.png" /> Aucun logement<br />\
    <img src="styles/legend/Tauxdemnageslocataires_7_1.png" /> 0 - 10<br />\
    <img src="styles/legend/Tauxdemnageslocataires_7_2.png" /> 10 - 20<br />\
    <img src="styles/legend/Tauxdemnageslocataires_7_3.png" /> 20 - 30<br />\
    <img src="styles/legend/Tauxdemnageslocataires_7_4.png" /> 30 - 40<br />\
    <img src="styles/legend/Tauxdemnageslocataires_7_5.png" /> 40-50<br />\
    <img src="styles/legend/Tauxdemnageslocataires_7_6.png" /> 50 - 100<br />' });
var format_Scoredestinations_8 = new ol.format.GeoJSON();
var features_Scoredestinations_8 = format_Scoredestinations_8.readFeatures(json_Scoredestinations_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Scoredestinations_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Scoredestinations_8.addFeatures(features_Scoredestinations_8);
var lyr_Scoredestinations_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Scoredestinations_8, 
                style: style_Scoredestinations_8,
                popuplayertitle: 'Score destinations',
                interactive: false,
    title: 'Score destinations<br />\
    <img src="styles/legend/Scoredestinations_8_0.png" /> Faible (0-55)<br />\
    <img src="styles/legend/Scoredestinations_8_1.png" /> Moyen (55-80)<br />\
    <img src="styles/legend/Scoredestinations_8_2.png" /> Élevé (81-100)<br />\
    <img src="styles/legend/Scoredestinations_8_3.png" /> Optimal (100)<br />\
    <img src="styles/legend/Scoredestinations_8_4.png" /> Sans logement<br />' });
var format_Tauxmarchabilit_9 = new ol.format.GeoJSON();
var features_Tauxmarchabilit_9 = format_Tauxmarchabilit_9.readFeatures(json_Tauxmarchabilit_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tauxmarchabilit_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tauxmarchabilit_9.addFeatures(features_Tauxmarchabilit_9);
var lyr_Tauxmarchabilit_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tauxmarchabilit_9, 
                style: style_Tauxmarchabilit_9,
                popuplayertitle: 'Taux marchabilité',
                interactive: false,
    title: 'Taux marchabilité<br />\
    <img src="styles/legend/Tauxmarchabilit_9_0.png" /> Très faible (0 - 25)<br />\
    <img src="styles/legend/Tauxmarchabilit_9_1.png" /> Faible (25 - 50)<br />\
    <img src="styles/legend/Tauxmarchabilit_9_2.png" /> Moyen (50 - 70)<br />\
    <img src="styles/legend/Tauxmarchabilit_9_3.png" /> Bon (70 - 90)<br />\
    <img src="styles/legend/Tauxmarchabilit_9_4.png" /> Optimal (90 - 100)<br />\
    <img src="styles/legend/Tauxmarchabilit_9_5.png" /> Aucune donnée<br />' });
var format_Profilsdtaills_10 = new ol.format.GeoJSON();
var features_Profilsdtaills_10 = format_Profilsdtaills_10.readFeatures(json_Profilsdtaills_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Profilsdtaills_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Profilsdtaills_10.addFeatures(features_Profilsdtaills_10);
var lyr_Profilsdtaills_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Profilsdtaills_10, 
                style: style_Profilsdtaills_10,
                popuplayertitle: 'Profils détaillés',
                interactive: false,
    title: 'Profils détaillés<br />\
    <img src="styles/legend/Profilsdtaills_10_0.png" /> 1 - Optimal<br />\
    <img src="styles/legend/Profilsdtaills_10_1.png" /> 2a - Bon - force destinations<br />\
    <img src="styles/legend/Profilsdtaills_10_2.png" /> 2b - Bon - force marchabilité<br />\
    <img src="styles/legend/Profilsdtaills_10_3.png" /> 3a - Moyen - force habitation<br />\
    <img src="styles/legend/Profilsdtaills_10_4.png" /> 3b - Moyen - force marchabilité<br />\
    <img src="styles/legend/Profilsdtaills_10_5.png" /> 3c - Moyen - force destinations<br />\
    <img src="styles/legend/Profilsdtaills_10_6.png" /> 4a - Faible - force habitation<br />\
    <img src="styles/legend/Profilsdtaills_10_7.png" /> 4b - Faible<br />\
    <img src="styles/legend/Profilsdtaills_10_8.png" /> 4c - Très faible<br />\
    <img src="styles/legend/Profilsdtaills_10_9.png" /> 0 - Hors catégorie<br />' });
var format_Profilsparent_11 = new ol.format.GeoJSON();
var features_Profilsparent_11 = format_Profilsparent_11.readFeatures(json_Profilsparent_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Profilsparent_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Profilsparent_11.addFeatures(features_Profilsparent_11);
var lyr_Profilsparent_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Profilsparent_11, 
                style: style_Profilsparent_11,
                popuplayertitle: 'Profils «parent»',
                interactive: false,
    title: 'Profils «parent»<br />\
    <img src="styles/legend/Profilsparent_11_0.png" /> Optimal<br />\
    <img src="styles/legend/Profilsparent_11_1.png" /> Bon<br />\
    <img src="styles/legend/Profilsparent_11_2.png" /> Moyen<br />\
    <img src="styles/legend/Profilsparent_11_3.png" /> Faible<br />\
    <img src="styles/legend/Profilsparent_11_4.png" /> Hors profil (sans logement)<br />' });
var format_Masquesanslogements_12 = new ol.format.GeoJSON();
var features_Masquesanslogements_12 = format_Masquesanslogements_12.readFeatures(json_Masquesanslogements_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Masquesanslogements_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Masquesanslogements_12.addFeatures(features_Masquesanslogements_12);
var lyr_Masquesanslogements_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Masquesanslogements_12, 
                style: style_Masquesanslogements_12,
                popuplayertitle: 'Masque sans logements',
                interactive: false,
    title: 'Masque sans logements<br />\
    <img src="styles/legend/Masquesanslogements_12_0.png" /> Sans logement<br />' });
var format_Primtresdurbanisation_13 = new ol.format.GeoJSON();
var features_Primtresdurbanisation_13 = format_Primtresdurbanisation_13.readFeatures(json_Primtresdurbanisation_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Primtresdurbanisation_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Primtresdurbanisation_13.addFeatures(features_Primtresdurbanisation_13);
var lyr_Primtresdurbanisation_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Primtresdurbanisation_13, 
                style: style_Primtresdurbanisation_13,
                popuplayertitle: 'Périmètres d\'urbanisation',
                interactive: false,
                title: '<img src="styles/legend/Primtresdurbanisation_13.png" /> Périmètres d\'urbanisation'
            });
var format_ReseaudemarcheMandres_14 = new ol.format.GeoJSON();
var features_ReseaudemarcheMandres_14 = format_ReseaudemarcheMandres_14.readFeatures(json_ReseaudemarcheMandres_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReseaudemarcheMandres_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReseaudemarcheMandres_14.addFeatures(features_ReseaudemarcheMandres_14);
var lyr_ReseaudemarcheMandres_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReseaudemarcheMandres_14, 
                style: style_ReseaudemarcheMandres_14,
                popuplayertitle: 'Reseau de marche (Méandres)',
                interactive: false,
                title: '<img src="styles/legend/ReseaudemarcheMandres_14.png" /> Reseau de marche (Méandres)'
            });
var group_Rfrentiels = new ol.layer.Group({
                                layers: [lyr_Masquesanslogements_12,lyr_Primtresdurbanisation_13,lyr_ReseaudemarcheMandres_14,],
                                fold: 'open',
                                title: 'Référentiels'});
var group_Profils = new ol.layer.Group({
                                layers: [lyr_Profilsdtaills_10,lyr_Profilsparent_11,],
                                fold: 'open',
                                title: 'Profils'});
var group_Mobilit = new ol.layer.Group({
                                layers: [lyr_Tauxmarchabilit_9,],
                                fold: 'open',
                                title: 'Mobilité'});
var group_Destinations = new ol.layer.Group({
                                layers: [lyr_Scoredestinations_8,],
                                fold: 'open',
                                title: 'Destinations'});
var group_Habitation = new ol.layer.Group({
                                layers: [lyr_Diversitrsidentielle_6,lyr_Tauxdemnageslocataires_7,],
                                fold: 'open',
                                title: 'Habitation'});
var group_Environnement = new ol.layer.Group({
                                layers: [lyr_Superficieduplusgrandparcfrais400m_4,lyr_Partdesuperficieenlotdechaleur_5,],
                                fold: 'open',
                                title: 'Environnement'});
var group_Fondsdecarte = new ol.layer.Group({
                                layers: [lyr_FondneutreCarto_0,lyr_SatelliteGoogle_1,],
                                fold: 'open',
                                title: 'Fonds de carte'});

lyr_FondneutreCarto_0.setVisible(true);lyr_SatelliteGoogle_1.setVisible(false);lyr_Densitrsidentielle_2.setVisible(false);lyr_IndicededfavorisationComRTS_3.setVisible(false);lyr_Superficieduplusgrandparcfrais400m_4.setVisible(false);lyr_Partdesuperficieenlotdechaleur_5.setVisible(false);lyr_Diversitrsidentielle_6.setVisible(false);lyr_Tauxdemnageslocataires_7.setVisible(false);lyr_Scoredestinations_8.setVisible(false);lyr_Tauxmarchabilit_9.setVisible(false);lyr_Profilsdtaills_10.setVisible(false);lyr_Profilsparent_11.setVisible(true);lyr_Masquesanslogements_12.setVisible(false);lyr_Primtresdurbanisation_13.setVisible(true);lyr_ReseaudemarcheMandres_14.setVisible(false);
var layersList = [group_Fondsdecarte,lyr_Densitrsidentielle_2,lyr_IndicededfavorisationComRTS_3,group_Environnement,group_Habitation,group_Destinations,group_Mobilit,group_Profils,group_Rfrentiels];
lyr_Densitrsidentielle_2.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_IndicededfavorisationComRTS_3.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Superficieduplusgrandparcfrais400m_4.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Partdesuperficieenlotdechaleur_5.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Diversitrsidentielle_6.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Tauxdemnageslocataires_7.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Scoredestinations_8.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Tauxmarchabilit_9.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Profilsdtaills_10.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Profilsparent_11.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Masquesanslogements_12.set('fieldAliases', {'fid': 'fid', 'GRID_ID': 'GRID_ID', 'Profils parents': 'Profil parent', 'profils_detailles': 'Profil détaillé', 'class_march_combine': 'Marchabilité (classe)', 'class_destinations': 'Destinations (classe)', 'class_habitation_combine': 'Habitation (classe)', 'taux_voies_march_800m': 'Taux de voirie marchable 800', 'taux_voies_march_400m': 'Taux de voirie marchable 400', 'taux_voies_march_combine': 'Taux de voirie marchable 400+800', 'DES_score': 'Score de destinations', 'Hab_diversite_class': 'Diversité résidentielle (classe)', 'Hab_locataire_class': 'Ménages locataires (classe)', 'tx_0_1_chmbr': 'Taux de logements 0-1 ch.', 'tx_2_chmbr': 'Taux de logements 2 ch.', 'tx_3p_chmbr': 'Taux de logements 3+ ch.', 'tx_locataire': 'Taux de ménages locataires', 'somme_logements': 'Nombre de logements', 'IDefComRTS': 'Indice de défavorisation', 'surface_IFU': 'Surface du plus grand parc «frais» à moins de 400m', 'icu_mean_100': 'Part de l\'hexagone en îlot de chaleur', });
lyr_Primtresdurbanisation_13.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'fid_aqcart': 'fid_aqcart', 'idlimmun': 'idlimmun', 'version': 'version', 'codemun': 'codemun', 'nommun': 'nommun', 'type': 'type', 'codemrc': 'codemrc', 'nommrc': 'nommrc', 'codereg': 'codereg', 'nomreg': 'nomreg', 'nomcommet': 'nomcommet', 'nommuncomp': 'nommuncomp', 'shape_leng': 'shape_leng', 'fid_perime': 'fid_perime', 'identifian': 'identifian', 'theme_prov': 'theme_prov', 'code_terri': 'code_terri', 'shape_le_1': 'shape_le_1', 'shape_le_2': 'shape_le_2', 'shape_area': 'shape_area', 'secteur': 'secteur', });
lyr_ReseaudemarcheMandres_14.set('fieldAliases', {'fid': 'fid', 'meandres': 'meandres', });
lyr_Densitrsidentielle_2.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': 'TextEdit', 'surface_IFU': 'TextEdit', 'icu_mean_100': 'TextEdit', });
lyr_IndicededfavorisationComRTS_3.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': 'TextEdit', 'surface_IFU': 'TextEdit', 'icu_mean_100': 'TextEdit', });
lyr_Superficieduplusgrandparcfrais400m_4.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': 'TextEdit', 'surface_IFU': 'TextEdit', 'icu_mean_100': 'TextEdit', });
lyr_Partdesuperficieenlotdechaleur_5.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'Hidden', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': 'TextEdit', 'surface_IFU': 'TextEdit', 'icu_mean_100': 'TextEdit', });
lyr_Diversitrsidentielle_6.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': '', 'surface_IFU': '', 'icu_mean_100': '', });
lyr_Tauxdemnageslocataires_7.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': '', 'surface_IFU': '', 'icu_mean_100': '', });
lyr_Scoredestinations_8.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': '', 'surface_IFU': '', 'icu_mean_100': '', });
lyr_Tauxmarchabilit_9.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': '', 'surface_IFU': '', 'icu_mean_100': '', });
lyr_Profilsdtaills_10.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'Range', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': '', 'surface_IFU': '', 'icu_mean_100': '', });
lyr_Profilsparent_11.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'Hidden', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': 'TextEdit', 'surface_IFU': 'TextEdit', 'icu_mean_100': 'TextEdit', });
lyr_Masquesanslogements_12.set('fieldImages', {'fid': 'TextEdit', 'GRID_ID': 'Hidden', 'Profils parents': 'TextEdit', 'profils_detailles': 'TextEdit', 'class_march_combine': 'Range', 'class_destinations': 'TextEdit', 'class_habitation_combine': 'Range', 'taux_voies_march_800m': 'TextEdit', 'taux_voies_march_400m': 'TextEdit', 'taux_voies_march_combine': 'TextEdit', 'DES_score': 'TextEdit', 'Hab_diversite_class': 'Range', 'Hab_locataire_class': 'Range', 'tx_0_1_chmbr': 'TextEdit', 'tx_2_chmbr': 'TextEdit', 'tx_3p_chmbr': 'TextEdit', 'tx_locataire': 'Range', 'somme_logements': 'TextEdit', 'IDefComRTS': 'TextEdit', 'surface_IFU': 'TextEdit', 'icu_mean_100': 'TextEdit', });
lyr_Primtresdurbanisation_13.set('fieldImages', {'fid': 'TextEdit', 'id': 'Range', 'fid_aqcart': 'TextEdit', 'idlimmun': 'TextEdit', 'version': 'TextEdit', 'codemun': 'TextEdit', 'nommun': 'TextEdit', 'type': 'TextEdit', 'codemrc': 'TextEdit', 'nommrc': 'TextEdit', 'codereg': 'TextEdit', 'nomreg': 'TextEdit', 'nomcommet': 'TextEdit', 'nommuncomp': 'TextEdit', 'shape_leng': 'TextEdit', 'fid_perime': 'TextEdit', 'identifian': 'TextEdit', 'theme_prov': 'TextEdit', 'code_terri': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_le_2': 'TextEdit', 'shape_area': 'TextEdit', 'secteur': 'TextEdit', });
lyr_ReseaudemarcheMandres_14.set('fieldImages', {'fid': 'TextEdit', 'meandres': 'Range', });
lyr_Densitrsidentielle_2.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_IndicededfavorisationComRTS_3.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Superficieduplusgrandparcfrais400m_4.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Partdesuperficieenlotdechaleur_5.set('fieldLabels', {'fid': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Diversitrsidentielle_6.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Tauxdemnageslocataires_7.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Scoredestinations_8.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Tauxmarchabilit_9.set('fieldLabels', {'fid': 'no label', 'GRID_ID': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Profilsdtaills_10.set('fieldLabels', {'fid': 'hidden field', 'GRID_ID': 'hidden field', 'Profils parents': 'inline label - visible with data', 'profils_detailles': 'inline label - visible with data', 'class_march_combine': 'inline label - visible with data', 'class_destinations': 'inline label - visible with data', 'class_habitation_combine': 'inline label - visible with data', 'taux_voies_march_800m': 'hidden field', 'taux_voies_march_400m': 'hidden field', 'taux_voies_march_combine': 'hidden field', 'DES_score': 'hidden field', 'Hab_diversite_class': 'hidden field', 'Hab_locataire_class': 'hidden field', 'tx_0_1_chmbr': 'hidden field', 'tx_2_chmbr': 'hidden field', 'tx_3p_chmbr': 'hidden field', 'tx_locataire': 'hidden field', 'somme_logements': 'hidden field', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Profilsparent_11.set('fieldLabels', {'fid': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Masquesanslogements_12.set('fieldLabels', {'fid': 'no label', 'Profils parents': 'no label', 'profils_detailles': 'no label', 'class_march_combine': 'no label', 'class_destinations': 'no label', 'class_habitation_combine': 'no label', 'taux_voies_march_800m': 'no label', 'taux_voies_march_400m': 'no label', 'taux_voies_march_combine': 'no label', 'DES_score': 'no label', 'Hab_diversite_class': 'no label', 'Hab_locataire_class': 'no label', 'tx_0_1_chmbr': 'no label', 'tx_2_chmbr': 'no label', 'tx_3p_chmbr': 'no label', 'tx_locataire': 'no label', 'somme_logements': 'no label', 'IDefComRTS': 'no label', 'surface_IFU': 'no label', 'icu_mean_100': 'no label', });
lyr_Primtresdurbanisation_13.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'fid_aqcart': 'no label', 'idlimmun': 'no label', 'version': 'no label', 'codemun': 'no label', 'nommun': 'no label', 'type': 'no label', 'codemrc': 'no label', 'nommrc': 'no label', 'codereg': 'no label', 'nomreg': 'no label', 'nomcommet': 'no label', 'nommuncomp': 'no label', 'shape_leng': 'no label', 'fid_perime': 'no label', 'identifian': 'no label', 'theme_prov': 'no label', 'code_terri': 'no label', 'shape_le_1': 'no label', 'shape_le_2': 'no label', 'shape_area': 'no label', 'secteur': 'no label', });
lyr_ReseaudemarcheMandres_14.set('fieldLabels', {'fid': 'no label', 'meandres': 'no label', });
lyr_ReseaudemarcheMandres_14.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});