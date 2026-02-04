import React, { forwardRef } from 'react';
import './Sticker.css';

const Sticker = forwardRef(({ data }, ref) => {
    const {
        productName = "The Queen of Spices | Pure Idukki Cardamom",
        arabicName = "ملكة التوابل | هيل إيدوكي النقي",
        story = "Harvested from the misty peaks of Idukki, Kerala, Our Spices are the definition of purity. Since 1990, Spice Route has rejected shortcuts to bring you 100% authentic spices.",
        storyAr = "يحصد هيلنا الأخضر من قمم إيدوكي الضبابية في ولاية كيرالا، وهو مثال للنقاء. منذ عام ١٩٩٠، تلتزم \"سبايس روت\" بتقديم توابل أصلية ١٠٠٪.",
        tagline1 = "Tradition you can Feel Over 3 decades",
        tagline2 = "PURE. POTENT. PREMIUM.",
        tagline1Ar = "تراث تشعر به. لأكثر من ٣ عقود",
        tagline2Ar = "نقي. قوي. فاخر.",
        origin = "India",
        originAr = "الهند",
        manufName = "SPICE ROUTE",
        manufEst = "EST 1990",
        manufAddress = "Paliyath Enterprises\nMarket Aluva, Kerala, India.",
        licenseNo = "21323180000512",
        ingredientsEn = "100% Whole Green Cardamom",
        ingredientsAr = "المكونات: ١٠٠٪ هيل أخضر كامل",
        netWeight = "50g",
        netWeightAr = "الوزن الصافي: ٥٠ غرام",
        barcode = "080819822797",
        socialHandle = "@spice_route_since_1990",
        // Nutrition Defaults
        servingsInfo = "servings per container",
        servingsInfoAr = "٤٣ حصة لكل عبوة",
        servingSize = "2.3 g (1 tsp)",
        calories = "5",
        totalFat = "0g",
        totalFatPercent = "0%",
        sodium = "0mg",
        sodiumPercent = "0%",
        totalCarb = "1.5g",
        totalCarbPercent = "1%",
        dietaryFiber = "1g",
        dietaryFiberPercent = "1%",
        protein = "0g",
        proteinPercent = "0%",
        vitD = "0mcg",
        calcium = "1.7mg",
        iron = "0.3mg",
        pkd = "......................................",
        useBy = "......................................",
        mrp = "......................................"
    } = data || {};

    return (
        <div className="sticker-wrapper">
            <div className="sticker-container" ref={ref}>

                {/* LEFT COLUMN */}
                <div className="col-left">
                    {/* Brand Header */}
                    <div className="brand-header">
                        {/* CSS Logo Icon */}
                        <div className="brand-icon">
                            <div className="b-rect r1"></div>
                            <div className="b-rect r2"></div>
                        </div>
                        <h1 className="brand-title">Spice<br />Route</h1>
                    </div>

                    {/* English Content */}
                    <div className="content-block">
                        <h2 className="title-en">{productName.replace('|', '|')}</h2>
                        <p className="story-text">{story}</p>
                        <p className="story-text" style={{ marginTop: '1mm' }}>
                            We meticulously source our spices with strict quality control. We believe every meal is an expression of love.
                        </p>

                        <div className="tagline-block">
                            <p className="tagline-main italic">{tagline1}</p>
                            <p className="tagline-sub bold color-green">{tagline2}</p>
                            <div style={{ borderBottom: '0.1mm solid #ccc', marginTop: '1mm', width: '100%' }}></div>
                        </div>
                    </div>

                    {/* Arabic Content */}
                    <div className="content-block rtl" style={{ textAlign: 'right' }}>
                        <h2 className="title-ar">{arabicName}</h2>
                        <p className="story-text">{storyAr}</p>
                        <div className="tagline-block" style={{ marginTop: '0.5mm' }}>
                            <p className="tagline-main">{tagline1Ar}</p>
                            <p className="tagline-sub">{tagline2Ar}</p>

                        </div>
                    </div>

                    {/* Origin Boxes (Side by Side) */}
                    <div className="origin-container">
                        <div className="origin-box">
                            <div className="lbl-sm">Country of Origin:</div>
                            <div className="lbl-bold">{origin}</div>
                        </div>
                        <div className="origin-box">
                            <div className="lbl-sm rtl">بلد المنشأ:</div>
                            <div className="lbl-bold rtl">{originAr}</div>
                        </div>
                    </div>
                    <div style={{ borderBottom: '0.1mm solid #ccc', marginTop: '1mm', width: '100%' }}></div>
                    {/* Manufacturer */}
                    <div className="manuf-block">
                        <div className="manuf-header">MANUFACTURED AND PACKED BY:</div>
                        <div className="manuf-details">
                            <strong className="color-green uppercase" style={{ fontSize: '2mm' }}>{manufName}</strong><br />
                            <span className="bold">{manufEst}</span><br />
                            <span style={{ whiteSpace: 'pre-line' }}>{manufAddress}</span>
                        </div>

                        <div className="manuf-details rtl" style={{ marginTop: '1mm' }}>
                            <div className="lbl-sm">صنع وتم تعبئته بواسطة:</div>
                            <strong>سبايس روت</strong><br />
                            تأسست ١٩٩٠<br />
                            باليات إنتربرايزس<br />
                            سوق ألوا، كيرالا، الهند.
                        </div>

                        {/* FSSAI */}
                        <div className="fssai-wrapper">
                            <div className="fssai-logo-img">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 541.25 161.73" style={{ width: '100%', height: '100%' }}>
                                    <g>
                                        <path fill="#f26522" d="M190.43,89.52c-15.2,5.56-31.5,6.58-47,2.2c-14.9-4.2-27.9-14-41.5-22.1c-15.6-9.3-33-15.9-51.1-17.7
		                                    c-19.3-1.9-38.6,2-55.9,11.2c-3.2,1.7-6.3,3.6-9.3,5.6l-8.4-14.1c3.5-2.4,7.2-4.6,11-6.6c20.6-11,43.2-15.6,66.1-13.4
		                                    c21.2,2.1,41.2,10.2,59.2,21.3c12.2,7.5,24.1,16.5,38.1,20.5c11.9,3.4,24.6,2.6,36.5-1.7L190.43,89.52z"/>
                                        <path fill="#8e8e8e" d="M178.63,111.42c-13.5,4.9-27.8,5.8-41.7,2c-13.2-3.7-24.7-12.4-36.8-19.6c-13.8-8.2-29.2-14.1-45.3-15.7
		                                    c-17.1-1.7-34.2,1.8-49.6,9.9c-2.8,1.5-5.6,3.2-8.2,5l-8.4-14.1c3.1-2.1,6.4-4.1,9.7-5.9c18.3-9.8,38.3-13.9,58.7-11.9
		                                    c18.8,1.9,36.6,9,52.5,18.9c10.8,6.7,21.4,14.6,33.8,18.2c10.5,3,21.8,2.3,32.3-1.5L178.63,111.42z"/>
                                        <path fill="#43a047" d="M166.83,133.32c-11.8,4.3-24.2,5.1-36.3,1.7c-11.5-3.2-21.5-10.8-32-17c-12-7.2-25.5-12.3-39.5-13.7
		                                    c-15-1.5-29.8,1.6-43.2,8.6c-2.5,1.3-4.9,2.8-7.2,4.3l-8.4-14.1c2.7-1.8,5.6-3.5,8.5-5.1c16-8.5,33.4-12.1,51.2-10.3
		                                    c16.3,1.6,31.9,7.9,45.8,16.5c9.4,5.8,18.6,12.7,29.5,15.8c9.2,2.6,19,2,28.2-1.3L166.83,133.32z"/>
                                        <circle fill="#f26522" cx="34.93" cy="30.22" r="14.6" />
                                        <text transform="matrix(1 0 0 1 211.2334 135.2158)" fill="#23408f" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontStyle="italic" fontSize="105">fssai</text>
                                    </g>
                                </svg>
                            </div>

                            <div className="fssai-no">
                                Lic. No. {licenseNo}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="col-right">
                    {/* Header */}
                    <div className="right-header">
                        <span className="quality-text">PREMIUM QUALITY</span>
                        <div className="veg-symbol">
                            <div className="v-circle"></div>
                        </div>
                    </div>

                    {/* Ingredients (Dark Box) */}
                    <div className="ingredients-strip">
                        <div className="ing-en">Ingredients: {ingredientsEn}</div>
                        <div className="ing-ar">{ingredientsAr}</div>
                    </div>

                    {/* Nutrition Facts */}
                    <div className="nutrition-panel">
                        <div className="nutri-head">
                            <div className="n-title">Nutrition Facts</div>
                            <div className="n-title-ar">حقائق تغذية</div>
                        </div>

                        <div className="n-row border-b-thick">
                            <div className="col">
                                <div className="row-spaced"><span>{servingsInfo}</span> <span className="rtl">{servingsInfoAr}</span></div>
                                <div className="row-spaced"><span><strong>Serving Size</strong> (حجم الحصة)</span> <span><strong>{servingSize}</strong></span></div>
                            </div>
                        </div>

                        <div className="n-row border-b-thick">
                            <div className="col">
                                <div className="amount-label">Amount Per Serving</div>
                                <div className="row-spaced align-end">
                                    <div className="cal-label">Calories <span className="ar-cal">(سعرات)</span></div>
                                    <div className="cal-val">{calories}</div>
                                </div>
                            </div>
                        </div>

                        <div className="daily-val-row"><span className="bold">% Daily Value *</span></div>

                        <div className="n-row border-b"><div className="row-spaced"><span><strong>Total Fat</strong> {totalFat} <span className="rtl ar-sub">الدهون الكلية</span></span> <span className="bold">{totalFatPercent}</span></div></div>
                        <div className="n-row border-b"><div className="row-spaced"><span className="indent">Sodium {sodium} <span className="rtl ar-sub">صوديوم</span></span> <span className="bold">{sodiumPercent}</span></div></div>
                        <div className="n-row border-b"><div className="row-spaced"><span><strong>Total Carb.</strong> {totalCarb} <span className="rtl ar-sub">الكربوهيدرات</span></span> <span className="bold">{totalCarbPercent}</span></div></div>
                        <div className="n-row border-b"><div className="row-spaced"><span className="indent">Dietary Fiber {dietaryFiber} <span className="rtl ar-sub">ألياف غذائية</span></span> <span className="bold">{dietaryFiberPercent}</span></div></div>
                        <div className="n-row border-b-thick"><div className="row-spaced"><span><strong>Protein</strong> {protein} <span className="rtl ar-sub">بروتين</span></span> <span className="bold">{proteinPercent}</span></div></div>

                        <div className="n-row vit-row">
                            <span>Vit. D {vitD}</span> • <span>Calcium {calcium}</span> • <span>Iron {iron}</span>
                        </div>
                    </div>

                    {/* Net Weight */}
                    <div className="net-weight-box">
                        <span className="bold">Net Weight: {netWeight}</span>
                        <span className="rtl bold">{netWeightAr}</span>
                    </div>

                    {/* Barcode */}
                    <div className="barcode-section">
                        <div className="barcode-bars"></div>
                        <div className="barcode-num">{barcode}</div>
                    </div>

                    {/* Social / Connect */}
                    <div className="social-section">
                        <span>Feedback/Connect with us</span>
                        <span className="social-handle bold" style={{ borderBottom: '1px solid #999', paddingBottom: '0.2mm', display: 'inline-block' }}>{socialHandle}</span>
                    </div>

                    {/* Footer Grid */}
                    <div className="footer-grid">
                        <div className="disposal-col">
                            <div className="trash-icon">🗑</div>
                            <div className="disp-text">
                                Keep Your City Clean<br />
                                Dispose Responsibly
                            </div>
                        </div>
                        <div className="storage-col">
                            <strong>Storage Conditions:</strong><br />
                            Keep in a cool and dry place.
                        </div>
                    </div>

                    {/* PKD Box */}
                    <div className="pkd-box">
                        <div className="pkd-line"><span>PKD:</span><span className={pkd ? "pkd-val" : "dots"}>{pkd ? new Date(pkd).toLocaleDateString('en-GB') : "......................................"}</span></div>
                        <div className="pkd-line"><span>USE BY:</span><span className={useBy ? "pkd-val" : "dots"}>{useBy ? new Date(useBy).toLocaleDateString('en-GB') : "......................................"}</span></div>
                        <div className="pkd-line"><span>MRP:</span><span className={mrp ? "pkd-val" : "dots"}>{mrp || "......................................"}</span></div>
                        <div className="tax-line">(Incl. of all taxes)</div>
                    </div>


                </div>

            </div>
        </div>
    );
});

export default Sticker;
