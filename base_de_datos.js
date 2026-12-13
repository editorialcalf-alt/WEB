const catalogoLibros = [
    // ==========================================
    // SISTEMA LONDRES (Solo 3 niveles)
    // ==========================================
    { id: 1, titulo: "Puzles: Sistema Londres", apertura: "Sistema Londres", nivel: "Principiante", elo: "-", paginas: 93, problemas: 515, descripcion: "Forma parte de la colección completa de puzles del Sistema Londres.", link: "https://www.amazon.es/gp/product/B0H9S32HJF?ref_=dbs_m_mng_rwt_calw_tpbk_0&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/sistema-londres" },
    { id: 2, titulo: "Puzles: Sistema Londres", apertura: "Sistema Londres", nivel: "Intermedio", elo: "-", paginas: 112, problemas: 631, descripcion: "Forma parte de la colección completa de puzles del Sistema Londres.", link: "https://www.amazon.es/gp/product/B0H9S8NC97?ref_=dbs_m_mng_rwt_calw_tpbk_1&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/sistema-londres" },
    { id: 3, titulo: "Puzles: Sistema Londres", apertura: "Sistema Londres", nivel: "Avanzado", elo: "-", paginas: 69, problemas: 365, descripcion: "Forma parte de la colección completa de puzles del Sistema Londres.", link: "https://www.amazon.es/gp/product/B0H9YWL6FN?ref_=dbs_m_mng_rwt_calw_tpbk_2&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/sistema-londres" },
    
    // ==========================================
    // CUATRO CABALLOS
    // ==========================================
    { id: 4, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Principiante", elo: "300-600", paginas: 131, problemas: 720, descripcion: "Colección de puzles de la apertura Cuatro Caballos.", link: "https://www.amazon.es/gp/product/B0H8ZTL534?ref_=dbs_m_mng_rwt_calw_tpbk_0&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/cuatro-caballos" },
    { id: 5, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Principiante", elo: "600-900", paginas: 135, problemas: 720, descripcion: "Colección de puzles de la apertura Cuatro Caballos.", link: "https://www.amazon.es/gp/product/B0H8ZXPS65?ref_=dbs_m_mng_rwt_calw_tpbk_1&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/cuatro-caballos" },
    { id: 6, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Principiante", elo: "900-1200", paginas: 135, problemas: 720, descripcion: "Colección de puzles de la apertura Cuatro Caballos.", link: "https://www.amazon.es/gp/product/B0H9RW8VSX?ref_=dbs_m_mng_rwt_calw_tpbk_2&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/cuatro-caballos" },
    { id: 7, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Intermedio", elo: "1200-1500", paginas: 133, problemas: 720, descripcion: "Colección de puzles de la apertura Cuatro Caballos.", link: "https://www.amazon.es/gp/product/B0H9S3VPQM?ref_=dbs_m_mng_rwt_calw_tpbk_3&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/cuatro-caballos" },
    { id: 8, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Intermedio", elo: "1500-1800", paginas: 133, problemas: 720, descripcion: "Colección de puzles de la apertura Cuatro Caballos.", link: "https://www.amazon.es/gp/product/B0H9RQFWXP?ref_=dbs_m_mng_rwt_calw_tpbk_4&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/cuatro-caballos" },
    { id: 9, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Intermedio", elo: "1800-2100", paginas: 134, problemas: 720, descripcion: "Colección de puzles de la apertura Cuatro Caballos.", link: "https://www.amazon.es/gp/product/B0H9RWPYGZ?ref_=dbs_m_mng_rwt_calw_tpbk_5&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/cuatro-caballos" },
    { id: 10, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Avanzado", elo: "2100-2400", paginas: 133, problemas: 720, descripcion: "Colección de puzles de la apertura Cuatro Caballos.", link: "https://www.amazon.es/gp/product/B0H9SGQJ1J?ref_=dbs_m_mng_rwt_calw_tpbk_6&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/cuatro-caballos" },
    { id: 11, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Avanzado", elo: "2400-2700", paginas: 101, problemas: 529, descripcion: "Colección de puzles de la apertura Cuatro Caballos.", link: "https://www.amazon.es/gp/product/B0H9S3VGXW?ref_=dbs_m_mng_rwt_calw_tpbk_7&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/cuatro-caballos" },

    // ==========================================
    // SICILIANA
    // ==========================================
    { id: 12, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Principiante", elo: "300-600", paginas: 151, problemas: 720, descripcion: "Colección de puzles de la apertura Siciliana.", link: "https://www.amazon.es/gp/product/B0H8SR9RKG?ref_=dbs_m_mng_rwt_calw_tpbk_0&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/siciliana" },
    { id: 13, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Principiante", elo: "600-900", paginas: 148, problemas: 720, descripcion: "Colección de puzles de la apertura Siciliana.", link: "https://www.amazon.es/gp/product/B0H8SFYGFP?ref_=dbs_m_mng_rwt_calw_tpbk_1&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/siciliana" },
    { id: 14, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Principiante", elo: "900-1200", paginas: 151, problemas: 720, descripcion: "Colección de puzles de la apertura Siciliana.", link: "https://www.amazon.es/gp/product/B0H8SKRXLC?ref_=dbs_m_mng_rwt_calw_tpbk_2&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/siciliana" },
    { id: 15, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Intermedio", elo: "1200-1500", paginas: 149, problemas: 720, descripcion: "Colección de puzles de la apertura Siciliana.", link: "https://www.amazon.es/gp/product/B0H8SLP7XR?ref_=dbs_m_mng_rwt_calw_tpbk_3&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/siciliana" },
    { id: 16, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Intermedio", elo: "1500-1800", paginas: 146, problemas: 720, descripcion: "Colección de puzles de la apertura Siciliana.", link: "https://www.amazon.es/gp/product/B0H8SRYVH6?ref_=dbs_m_mng_rwt_calw_tpbk_4&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/siciliana" },
    { id: 17, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Intermedio", elo: "1800-2100", paginas: 148, problemas: 720, descripcion: "Colección de puzles de la apertura Siciliana.", link: "https://www.amazon.es/gp/product/B0H8T377X5?ref_=dbs_m_mng_rwt_calw_tpbk_5&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/siciliana" },
    { id: 18, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Avanzado", elo: "2100-2400", paginas: 150, problemas: 720, descripcion: "Colección de puzles de la apertura Siciliana.", link: "https://www.amazon.es/gp/product/B0H8SYZM3J?ref_=dbs_m_mng_rwt_calw_tpbk_6&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/siciliana" },
    { id: 19, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Avanzado", elo: "2400-2700", paginas: 152, problemas: 720, descripcion: "Colección de puzles de la apertura Siciliana.", link: "https://www.amazon.es/gp/product/B0H8SS2X9X?ref_=dbs_m_mng_rwt_calw_tpbk_7&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/siciliana" },

    // ==========================================
    // DEFENSA CARO-KANN
    // ==========================================
    { id: 20, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Principiante", elo: "300-600", paginas: 136, problemas: 720, descripcion: "Colección de puzles de la Defensa Caro-Kann.", link: "https://www.amazon.es/gp/product/B0H87X25TC?ref_=dbs_m_mng_rwt_calw_tpbk_0&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/caro-kann" },
    { id: 21, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Principiante", elo: "600-900", paginas: 136, problemas: 720, descripcion: "Colección de puzles de la Defensa Caro-Kann.", link: "https://www.amazon.es/gp/product/B0H888127P?ref_=dbs_m_mng_rwt_calw_tpbk_1&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/caro-kann" },
    { id: 22, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Principiante", elo: "900-1200", paginas: 137, problemas: 720, descripcion: "Colección de puzles de la Defensa Caro-Kann.", link: "https://www.amazon.es/gp/product/B0H8CQDK9N?ref_=dbs_m_mng_rwt_calw_tpbk_2&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/caro-kann" },
    { id: 23, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Intermedio", elo: "1200-1500", paginas: 139, problemas: 720, descripcion: "Colección de puzles de la Defensa Caro-Kann.", link: "https://www.amazon.es/gp/product/B0H8D82SQC?ref_=dbs_m_mng_rwt_calw_tpbk_3&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/caro-kann" },
    { id: 24, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Intermedio", elo: "1500-1800", paginas: 141, problemas: 720, descripcion: "Colección de puzles de la Defensa Caro-Kann.", link: "https://www.amazon.es/gp/product/B0H8D1W95D?ref_=dbs_m_mng_rwt_calw_tpbk_4&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/caro-kann" },
    { id: 25, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Intermedio", elo: "1800-2100", paginas: 139, problemas: 720, descripcion: "Colección de puzles de la Defensa Caro-Kann.", link: "https://www.amazon.es/gp/product/B0H8D787T3?ref_=dbs_m_mng_rwt_calw_tpbk_5&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/caro-kann" },
    { id: 26, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Avanzado", elo: "2100-2400", paginas: 139, problemas: 720, descripcion: "Colección de puzles de la Defensa Caro-Kann.", link: "https://www.amazon.es/gp/product/B0H8D62YK2?ref_=dbs_m_mng_rwt_calw_tpbk_6&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/caro-kann" },
    { id: 27, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Avanzado", elo: "2400-2700", paginas: 138, problemas: 720, descripcion: "Colección de puzles de la Defensa Caro-Kann.", link: "https://www.amazon.es/gp/product/B0H87MKZXH?ref_=dbs_m_mng_rwt_calw_tpbk_7&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/caro-kann" },

    // ==========================================
    // GAMBITO DE DAMA
    // ==========================================
    { id: 28, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Principiante", elo: "300-600", paginas: 147, problemas: 720, descripcion: "Colección de puzles del Gambito de Dama.", link: "https://www.amazon.es/gp/product/B0H9YT7VY9?ref_=dbs_m_mng_rwt_calw_tpbk_0&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/gambito-de-dama" },
    { id: 29, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Principiante", elo: "600-900", paginas: 148, problemas: 720, descripcion: "Colección de puzles del Gambito de Dama.", link: "https://www.amazon.es/gp/product/B0HBX856ZM?ref_=dbs_m_mng_rwt_calw_tpbk_1&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/gambito-de-dama" },
    { id: 30, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Principiante", elo: "900-1200", paginas: 147, problemas: 720, descripcion: "Colección de puzles del Gambito de Dama.", link: "https://www.amazon.es/gp/product/B0HBXB61P8?ref_=dbs_m_mng_rwt_calw_tpbk_2&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/gambito-de-dama" },
    { id: 31, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Intermedio", elo: "1200-1500", paginas: 147, problemas: 720, descripcion: "Colección de puzles del Gambito de Dama.", link: "https://www.amazon.es/gp/product/B0HBWZS61Q?ref_=dbs_m_mng_rwt_calw_tpbk_3&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/gambito-de-dama" },
    { id: 32, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Intermedio", elo: "1500-1800", paginas: 149, problemas: 720, descripcion: "Colección de puzles del Gambito de Dama.", link: "https://www.amazon.es/gp/product/B0HBXBN318?ref_=dbs_m_mng_rwt_calw_tpbk_4&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/gambito-de-dama" },
    { id: 33, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Intermedio", elo: "1800-2100", paginas: 148, problemas: 720, descripcion: "Colección de puzles del Gambito de Dama.", link: "https://www.amazon.es/gp/product/B0HBXGZQSF?ref_=dbs_m_mng_rwt_calw_tpbk_5&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/gambito-de-dama" },
    { id: 34, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Avanzado", elo: "2100-2400", paginas: 148, problemas: 720, descripcion: "Colección de puzles del Gambito de Dama.", link: "https://www.amazon.es/gp/product/B0HBXP6SQ2?ref_=dbs_m_mng_rwt_calw_tpbk_6&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/gambito-de-dama" },
    { id: 35, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Avanzado", elo: "2400-2700", paginas: 148, problemas: 720, descripcion: "Colección de puzles del Gambito de Dama.", link: "https://www.amazon.es/gp/product/B0HBXND77J?ref_=dbs_m_mng_rwt_calw_tpbk_7&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/gambito-de-dama" },

    // ==========================================
    // ITALIANA
    // ==========================================
    { id: 36, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Principiante", elo: "300-600", paginas: 140, problemas: 720, descripcion: "Colección de puzles de la apertura Italiana.", link: "https://www.amazon.es/gp/product/B0HBXQ6G9N?ref_=dbs_m_mng_rwt_calw_tpbk_0&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/italiana" },
    { id: 37, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Principiante", elo: "600-900", paginas: 139, problemas: 720, descripcion: "Colección de puzles de la apertura Italiana.", link: "https://www.amazon.es/gp/product/B0HBXLHRZH?ref_=dbs_m_mng_rwt_calw_tpbk_1&storeType=ebooks", linkGumroad: "https://editorialcalf.gumroad.com/l/italiana" },
    { id: 38, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Principiante", elo: "900-1200", paginas: 139, problemas: 720, descripcion: "Colección de puzles de la apertura Italiana.", link: "https://www.amazon.es/Puzles-Ajedrez-Apertura-Principiantes-jugadores/dp/B0HC2N2YPD?ref_=ast_author_mpb", linkGumroad: "https://editorialcalf.gumroad.com/l/italiana" },
    { id: 39, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Intermedio", elo: "1200-1500", paginas: 138, problemas: 720, descripcion: "Colección de puzles de la apertura Italiana.", link: "https://www.amazon.es/dp/B0HCP3GQJ3?ref_=ast_author_dp_rw&th=1&psc=1&dib=eyJ2IjoiMSJ9.o-oe1P7icvv0wMNd6B8HptQyveL-p3Er1-GnIqn8eBoCOSw7I0VAVDtrul3V48D0BD6bFubmYuHk421xiiy49MOp8jUR8C6-DbzHt_Spa1uWYTV8p4wO6PtjMiRD90Ua2EVSlNnTVvQnr4TwaoUfq3Mr_o3Rb4VDYbs8yvq7_98PWlHHh2WYN-W4-rZQj8vx_i4A1CW1rtwWc8NoC9_0tj-tn0UypPf0s3dnLgLXcKY.kW18G48lBBe-ZIvSZiZ-pcOLjzKlubb7mm21c0fLsRc&dib_tag=AUTHOR", linkGumroad: "https://editorialcalf.gumroad.com/l/italiana" },
    { id: 40, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Intermedio", elo: "1500-1800", paginas: 137, problemas: 720, descripcion: "Colección de puzles de la apertura Italiana.", link: "https://www.amazon.es/dp/B0HCNV4KJZ?ref_=ast_author_dp_rw&th=1&psc=1&dib=eyJ2IjoiMSJ9.o-oe1P7icvv0wMNd6B8HptQyveL-p3Er1-GnIqn8eBoCOSw7I0VAVDtrul3V48D0BD6bFubmYuHk421xiiy49MOp8jUR8C6-DbzHt_Spa1uWYTV8p4wO6PtjMiRD90Ua2EVSlNnTVvQnr4TwaoUfq3Mr_o3Rb4VDYbs8yvq7_98PWlHHh2WYN-W4-rZQj8vx_i4A1CW1rtwWc8NoC9_0tj-tn0UypPf0s3dnLgLXcKY.kW18G48lBBe-ZIvSZiZ-pcOLjzKlubb7mm21c0fLsRc&dib_tag=AUTHOR#detailBullets_feature_div", linkGumroad: "https://editorialcalf.gumroad.com/l/italiana" },
    { id: 41, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Intermedio", elo: "1800-2100", paginas: 137, problemas: 720, descripcion: "Colección de puzles de la apertura Italiana.", link: "https://www.amazon.es/dp/B0HCP2LKYD?ref_=ast_author_dp_rw&th=1&psc=1&dib=eyJ2IjoiMSJ9.o-oe1P7icvv0wMNd6B8HptQyveL-p3Er1-GnIqn8eBoCOSw7I0VAVDtrul3V48D0BD6bFubmYuHk421xiiy49MOp8jUR8C6-DbzHt_Spa1uWYTV8p4wO6PtjMiRD90Ua2EVSlNnTVvQnr4TwaoUfq3Mr_o3Rb4VDYbs8yvq7_98PWlHHh2WYN-W4-rZQj8vx_i4A1CW1rtwWc8NoC9_0tj-tn0UypPf0s3dnLgLXcKY.kW18G48lBBe-ZIvSZiZ-pcOLjzKlubb7mm21c0fLsRc&dib_tag=AUTHOR", linkGumroad: "https://editorialcalf.gumroad.com/l/italiana" },
    { id: 42, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Avanzado", elo: "2100-2400", paginas: 148, problemas: 720, descripcion: "Colección de puzles de la apertura Italiana.", link: "https://www.amazon.es/dp/B0HCNV3ZXY", linkGumroad: "https://editorialcalf.gumroad.com/l/italiana" },
    { id: 43, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Avanzado", elo: "2400-2700", paginas: 148, problemas: 720, descripcion: "Colección de puzles de la apertura Italiana.", link: "https://www.amazon.es/dp/B0HCP2MT49", linkGumroad: "https://editorialcalf.gumroad.com/l/italiana" },

    // ==========================================
    // RUY LÓPEZ
    // ==========================================
    { id: 44, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Principiante", elo: "300-600", paginas: 148, problemas: 720, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "https://www.amazon.es/dp/B0HCSM36KJ", linkGumroad: "https://editorialcalf.gumroad.com/l/ruy-lopez" },
    { id: 45, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Principiante", elo: "600-900", paginas: 148, problemas: 720, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "https://www.amazon.es/dp/B0HCPCK7KN", linkGumroad: "https://editorialcalf.gumroad.com/l/ruy-lopez" },
    { id: 46, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Principiante", elo: "900-1200", paginas: 148, problemas: 720, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "https://www.amazon.es/dp/B0HCSW1V8W", linkGumroad: "https://editorialcalf.gumroad.com/l/ruy-lopez" },
    { id: 47, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Intermedio", elo: "1200-1500", paginas: 148, problemas: 720, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "https://www.amazon.es/dp/B0HCP2WJ32", linkGumroad: "https://editorialcalf.gumroad.com/l/ruy-lopez" },
    { id: 48, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Intermedio", elo: "1500-1800", paginas: 148, problemas: 720, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "https://www.amazon.es/dp/B0HVKZD4XJ", linkGumroad: "https://editorialcalf.gumroad.com/l/ruy-lopez" },
    { id: 49, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Intermedio", elo: "1800-2100", paginas: 148, problemas: 720, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "https://www.amazon.es/dp/B0HVL3FFRJ", linkGumroad: "https://editorialcalf.gumroad.com/l/ruy-lopez" },
    { id: 50, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Avanzado", elo: "2100-2400", paginas: 148, problemas: 720, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/ruy-lopez" },
    { id: 51, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Avanzado", elo: "2400-2700", paginas: 148, problemas: 720, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/ruy-lopez" },

    // ==========================================
    // LABERINTOS DE AJEDREZ (4 Volúmenes · 720 retos)
    // ==========================================
    { id: 52, titulo: "Laberintos del Caballo: Iniciación", apertura: "Laberintos de Ajedrez", nivel: "Principiante", elo: "0-800", paginas: 52, problemas: 180, descripcion: "Vol. 1 · Niños (6+ años) y principiantes. 180 laberintos progresivos de 3 a 5 jugadas para dominar el salto en L sin pisar casillas vigiladas.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/laberintos-ajedrez", demoUrl: "laberintos.html" },
    { id: 53, titulo: "Laberintos del Caballo: Nivel Club", apertura: "Laberintos de Ajedrez", nivel: "Intermedio", elo: "800-1500", paginas: 52, problemas: 180, descripcion: "Vol. 2 · 180 rutas profundas de caballo de 5 a 8 jugadas rodeando redes cruzadas de alfiles, torres y damas negras.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/laberintos-ajedrez", demoUrl: "laberintos.html" },
    { id: 54, titulo: "Laberintos de Torre y Alfil", apertura: "Laberintos de Ajedrez", nivel: "Intermedio", elo: "600-1400", paginas: 52, problemas: 180, descripcion: "Vol. 3 · 180 laberintos de largo alcance para entrenar columnas, filas, diagonales y rayos X sin regalar piezas.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/laberintos-ajedrez", demoUrl: "laberintos.html" },
    { id: 55, titulo: "Laberintos de Dama y Rey", apertura: "Laberintos de Ajedrez", nivel: "Avanzado", elo: "900-1800", paginas: 52, problemas: 180, descripcion: "Vol. 4 · 180 retos avanzados de escapes de rey bajo fuego cruzado y rutas precisas de dama (3 a 9 jugadas).", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/laberintos-ajedrez", demoUrl: "laberintos.html" },

    // ==========================================
    // AJEDREZ SOLITARIO (4 Volúmenes · 720 retos)
    // ==========================================
    { id: 56, titulo: "Ajedrez Solitario 4×4: Iniciación", apertura: "Ajedrez Solitario", nivel: "Principiante", elo: "0-800", paginas: 38, problemas: 180, descripcion: "Vol. 1 · Niños (7+ años) y principiantes. 180 cadenas de 3 capturas en tablero 4×4 hasta dejar una sola pieza.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/ajedrez-solitario", demoUrl: "solitario.html" },
    { id: 57, titulo: "Ajedrez Solitario 4×4: Intermedio", apertura: "Ajedrez Solitario", nivel: "Intermedio", elo: "800-1300", paginas: 38, problemas: 180, descripcion: "Vol. 2 · 180 secuencias de 5 piezas (4 capturas) en tablero 4×4 con ramas trampa verificadas.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/ajedrez-solitario", demoUrl: "solitario.html" },
    { id: 58, titulo: "Ajedrez Solitario 5×5: Nivel Club", apertura: "Ajedrez Solitario", nivel: "Intermedio", elo: "1100-1600", paginas: 38, problemas: 180, descripcion: "Vol. 3 · 180 retos en tablero 5×5 con 6 piezas y 5 capturas encadenadas para jugadores de club.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/ajedrez-solitario", demoUrl: "solitario.html" },
    { id: 59, titulo: "Ajedrez Solitario 5×5: Desafío Maestro", apertura: "Ajedrez Solitario", nivel: "Avanzado", elo: "1400-2000", paginas: 38, problemas: 180, descripcion: "Vol. 4 · 180 redes complejas de 7 piezas en 5×5 con múltiples caminos falsos que exigen cálculo profundo.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/ajedrez-solitario", demoUrl: "solitario.html" },

    // ==========================================
    // VISIÓN A CIEGAS Y COORDENADAS (4 Volúmenes · 720 ejercicios)
    // ==========================================
    { id: 60, titulo: "Visión a Ciegas: Coordenadas y Colores", apertura: "Visión a Ciegas", nivel: "Principiante", elo: "0-900", paginas: 38, problemas: 180, descripcion: "Vol. 1 · Niños (6+ años) y principiantes. 180 ejercicios de color de casillas, geometría básica y simetría con tablero revelable.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/vision-a-ciegas", demoUrl: "vision.html" },
    { id: 61, titulo: "Visión a Ciegas: Diagonales y Rayos X", apertura: "Visión a Ciegas", nivel: "Intermedio", elo: "800-1400", paginas: 38, problemas: 180, descripcion: "Vol. 2 · 180 ejercicios de cruces de Alfil y Torre, puentes en 2 jugadas y grandes diagonales sin mirar el tablero.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/vision-a-ciegas", demoUrl: "vision.html" },
    { id: 62, titulo: "Visión a Ciegas: Saltos de Caballo", apertura: "Visión a Ciegas", nivel: "Intermedio", elo: "1000-1600", paginas: 38, problemas: 180, descripcion: "Vol. 3 · 180 ejercicios de ataques, saltos intermedios y distancias mínimas de caballo calculados en la mente.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/vision-a-ciegas", demoUrl: "vision.html" },
    { id: 63, titulo: "Visión a Ciegas: Ataques Invisibles", apertura: "Visión a Ciegas", nivel: "Avanzado", elo: "1300-2000", paginas: 38, problemas: 180, descripcion: "Vol. 4 · 180 retos avanzados de horquillas de caballo sin tablero, escapes de rey y ataques combinados.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/vision-a-ciegas", demoUrl: "vision.html" },

    // ==========================================
    // RECORRIDOS DEL CABALLO (4 Volúmenes · 600 recorridos)
    // ==========================================
    { id: 64, titulo: "Recorridos del Caballo: Tableros 5×5", apertura: "Recorridos del Caballo", nivel: "Principiante", elo: "0-900", paginas: 60, problemas: 150, descripcion: "Vol. 1 · Niños (7+ años) y principiantes. 150 recorridos guiados de 25 casillas con pistas numeradas.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/recorridos-caballo", demoUrl: "recorridos.html" },
    { id: 65, titulo: "Recorridos del Caballo: Tableros 6×6", apertura: "Recorridos del Caballo", nivel: "Intermedio", elo: "800-1400", paginas: 60, problemas: 150, descripcion: "Vol. 2 · 150 recorridos de 36 casillas para entrenar planificación espacial y salto en L.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/recorridos-caballo", demoUrl: "recorridos.html" },
    { id: 66, titulo: "Recorridos del Caballo: Con Obstáculos", apertura: "Recorridos del Caballo", nivel: "Intermedio", elo: "1000-1600", paginas: 60, problemas: 150, descripcion: "Vol. 3 · 150 tableros 6×6 y 7×7 con casillas bloqueadas formando laberintos lógicos únicos.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/recorridos-caballo", demoUrl: "recorridos.html" },
    { id: 67, titulo: "Recorridos del Caballo: Clásico 8×8", apertura: "Recorridos del Caballo", nivel: "Avanzado", elo: "1200-2000", paginas: 60, problemas: 150, descripcion: "Vol. 4 · 150 recorridos completos en el tablero clásico de 64 casillas con casillas guía.", link: "", linkGumroad: "https://editorialcalf.gumroad.com/l/recorridos-caballo", demoUrl: "recorridos.html" }
];

const series = [
    {
        id: 'sistema-londres',
        nombre: 'Sistema Londres',
        descripcion: 'Domina el Sistema Londres con puzles progresivos. Desde lo básico hasta el análisis avanzado.',
        librosId: [1, 2, 3],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/sistema-londres',
        total: 0
    },
    {
        id: 'cuatro-caballos',
        nombre: 'Cuatro Caballos',
        descripcion: 'Entrena con los patrones tácticos más frecuentes en la apertura Cuatro Caballos. 8 volúmenes ordenados por nivel.',
        librosId: [4, 5, 6, 7, 8, 9, 10, 11],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/cuatro-caballos',
        total: 0
    },
    {
        id: 'siciliana',
        nombre: 'Siciliana',
        descripcion: 'La apertura favorita de los ajedrecistas modernos. Colección completa con 8 niveles de dificultad.',
        librosId: [12, 13, 14, 15, 16, 17, 18, 19],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/siciliana',
        total: 0
    },
    {
        id: 'defensa-caro-kann',
        nombre: 'Defensa Caro-Kann',
        descripcion: 'Sólida y táctica. Aprende a dominar los puzles tácticos en la Defensa Caro-Kann.',
        librosId: [20, 21, 22, 23, 24, 25, 26, 27],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/caro-kann',
        total: 0
    },
    {
        id: 'gambito-dama',
        nombre: 'Gambito de Dama',
        descripcion: 'Juega como los grandes maestros. Colección de puzles del Gambito de Dama en 8 volúmenes.',
        librosId: [28, 29, 30, 31, 32, 33, 34, 35],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/gambito-de-dama',
        total: 0
    },
    {
        id: 'italiana',
        nombre: 'Italiana',
        descripcion: 'Clásica y elegante. Mejora tus habilidades tácticas con los patrones de la apertura Italiana.',
        librosId: [36, 37, 38, 39, 40, 41, 42, 43],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/italiana',
        total: 0
    },
    {
        id: 'ruy-lopez',
        nombre: 'Ruy López',
        descripcion: 'La apertura favorita de Kasparov. Serie completa de puzles ordenados por complejidad.',
        librosId: [44, 45, 46, 47, 48, 49, 50, 51],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/ruy-lopez',
        total: 0
    },
    {
        id: 'laberintos-ajedrez',
        nombre: 'Laberintos de Ajedrez',
        descripcion: 'Entrena la visión de tablero sin memorizar aperturas: 4 volúmenes progresivos (720 laberintos) para niños 6+ y jugadores de club.',
        librosId: [52, 53, 54, 55],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/laberintos-ajedrez',
        demoUrl: 'laberintos.html',
        total: 0
    },
    {
        id: 'ajedrez-solitario',
        nombre: 'Ajedrez Solitario (4×4 y 5×5)',
        descripcion: 'Cada jugada es una captura hasta dejar una sola pieza. 4 volúmenes progresivos con 720 retos verificados.',
        librosId: [56, 57, 58, 59],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/ajedrez-solitario',
        demoUrl: 'solitario.html',
        total: 0
    },
    {
        id: 'vision-a-ciegas',
        nombre: 'Visión a Ciegas y Coordenadas',
        descripcion: 'Domina las 64 casillas en tu mente: colores, diagonales, saltos de caballo y ataques invisibles en 4 volúmenes (720 ejercicios).',
        librosId: [60, 61, 62, 63],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/vision-a-ciegas',
        demoUrl: 'vision.html',
        total: 0
    },
    {
        id: 'recorridos-caballo',
        nombre: 'Recorridos del Caballo',
        descripcion: 'Visita todas las casillas exactamente una vez con el salto en L. 4 volúmenes (600 recorridos de 5×5 a 8×8).',
        librosId: [64, 65, 66, 67],
        linkGumroad: 'https://editorialcalf.gumroad.com/l/recorridos-caballo',
        demoUrl: 'recorridos.html',
        total: 0
    }
];
 
// Calcular total de problemas por serie
series.forEach(s => {
    s.total = s.librosId.reduce((sum, id) => {
        const libro = catalogoLibros.find(l => l.id === id);
        return sum + (libro.problemas ? libro.problemas : 0);
    }, 0);
});