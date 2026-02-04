import React, { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Sticker from './Sticker';
import './App.css';

function App() {
  const stickerRef = useRef();

  const [formData, setFormData] = useState({
    productName: "The Queen of Spices | Pure Idukki Cardamom",
    arabicName: "ملكة التوابل | هيل إيدوكي النقي",
    story: "Harvested from the misty peaks of Idukki, Kerala, Our Spices are the definition of purity. Since 1990, Spice Route has rejected shortcuts to bring you 100% authentic spices.",
    storyAr: "يحصد هيلنا الأخضر من قمم إيدوكي الضبابية في ولاية كيرالا، وهو مثال للنقاء. منذ عام ١٩٩٠، تلتزم \"سبايس روت\" بتقديم توابل أصلية ١٠٠٪.",
    origin: "India",
    originAr: "ولاية كيرالا، الهند",
    licenseNo: "21323180000512",
    ingredientsEn: "100% Whole Green Cardamom",
    ingredientsAr: "المكونات: ١٠٠٪ هيل أخضر كامل",
    netWeight: "50g",
    netWeightAr: "الوزن الصافي: ٥٠ غرام",
    barcode: "0 80819 82279 7",
    socialHandle: "@spice_route_since_1990",
    // Nutrition
    servingsInfo: "servings per container",
    servingsInfoAr: "٤٣ حصة لكل عبوة",
    servingSize: "2.3 g (1 tsp)",
    calories: "5",
    totalFat: "0g",
    totalFatPercent: "0%",
    sodium: "0mg",
    sodiumPercent: "0%",
    totalCarb: "1.5g",
    totalCarbPercent: "1%",
    dietaryFiber: "1g",
    dietaryFiberPercent: "1%",
    protein: "0g",
    proteinPercent: "0%",
    vitD: "0mcg",
    calcium: "1.7mg",
    iron: "0.3mg",
    pkd: "",
    useBy: "",
    mrp: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDownloadPdf = async () => {
    const element = stickerRef.current;
    if (!element) return;

    // High quality capture
    const canvas = await html2canvas(element, {
      scale: 4,
      useCORS: true
    });

    const imgData = canvas.toDataURL('image/jpeg', 1.0);

    // PDF 80mm x 100mm
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: [80, 100]
    });

    pdf.addImage(imgData, 'JPEG', 0, 0, 80, 100);
    pdf.save(`Spice_Route_Sticker.pdf`);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Spice Route Label Generator</h1>
        <button className="btn-download" onClick={handleDownloadPdf}>
          Download Print-Ready PDF
        </button>
      </header>

      <main className="main-content">
        <div className="editor-panel">
          <h3>Label Details</h3>

          <div className="form-group">
            <label>Title Line (Split by | )</label>
            <input name="productName" value={formData.productName} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Arabic Title (Split by | )</label>
            <input name="arabicName" value={formData.arabicName} onChange={handleChange} dir="rtl" />
          </div>

          <div className="form-group">
            <label>Brand Story (English)</label>
            <textarea name="story" value={formData.story} onChange={handleChange} rows="4" />
          </div>

          <div className="form-group">
            <label>Brand Story (Arabic)</label>
            <textarea name="storyAr" value={formData.storyAr} onChange={handleChange} rows="3" dir="rtl" />
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Origin (En)</label>
              <input name="origin" value={formData.origin} onChange={handleChange} />
            </div>
            <div className="form-group half">
              <label>Origin (Ar)</label>
              <input name="originAr" value={formData.originAr} onChange={handleChange} dir="rtl" />
            </div>
          </div>

          <div className="form-group">
            <label>Ingredients (English)</label>
            <input name="ingredientsEn" value={formData.ingredientsEn} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Ingredients (Arabic)</label>
            <input name="ingredientsAr" value={formData.ingredientsAr} onChange={handleChange} dir="rtl" />
          </div>

          <div className="form-group">
            <label>FSSAI License No.</label>
            <input name="licenseNo" value={formData.licenseNo} onChange={handleChange} />
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Net Weight (En)</label>
              <input name="netWeight" value={formData.netWeight} onChange={handleChange} />
            </div>
            <div className="form-group half">
              <label>Net Weight (Ar)</label>
              <input name="netWeightAr" value={formData.netWeightAr} onChange={handleChange} dir="rtl" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Barcode</label>
              <input name="barcode" value={formData.barcode} onChange={handleChange} />
            </div>
            <div className="form-group half">
              <label>Social Handle</label>
              <input name="socialHandle" value={formData.socialHandle} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group"><label>PKD</label><input type="date" name="pkd" value={formData.pkd} onChange={handleChange} /></div>
            <div className="form-group"><label>Use By</label><input type="date" name="useBy" value={formData.useBy} onChange={handleChange} /></div>
            <div className="form-group"><label>MRP</label><input name="mrp" value={formData.mrp} onChange={handleChange} placeholder="......................................" /></div>
          </div>

          <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', borderBottom: '1px solid #eee' }}>Nutrition Facts</h4>
          <div className="form-group">
            <label>Servings Info (En)</label>
            <input name="servingsInfo" value={formData.servingsInfo} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Servings Info (Ar)</label>
            <input name="servingsInfoAr" value={formData.servingsInfoAr} onChange={handleChange} dir="rtl" />
          </div>
          <div className="form-group">
            <label>Serving Size</label>
            <input name="servingSize" value={formData.servingSize} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Calories</label>
            <input name="calories" value={formData.calories} onChange={handleChange} />
          </div>

          <div className="form-row">
            <div className="form-group half"><label>Total Fat</label><input name="totalFat" value={formData.totalFat} onChange={handleChange} /></div>
            <div className="form-group half"><label>%</label><input name="totalFatPercent" value={formData.totalFatPercent} onChange={handleChange} /></div>
          </div>
          <div className="form-row">
            <div className="form-group half"><label>Sodium</label><input name="sodium" value={formData.sodium} onChange={handleChange} /></div>
            <div className="form-group half"><label>%</label><input name="sodiumPercent" value={formData.sodiumPercent} onChange={handleChange} /></div>
          </div>
          <div className="form-row">
            <div className="form-group half"><label>Carb</label><input name="totalCarb" value={formData.totalCarb} onChange={handleChange} /></div>
            <div className="form-group half"><label>%</label><input name="totalCarbPercent" value={formData.totalCarbPercent} onChange={handleChange} /></div>
          </div>
          <div className="form-row">
            <div className="form-group half"><label>Fiber</label><input name="dietaryFiber" value={formData.dietaryFiber} onChange={handleChange} /></div>
            <div className="form-group half"><label>%</label><input name="dietaryFiberPercent" value={formData.dietaryFiberPercent} onChange={handleChange} /></div>
          </div>
          <div className="form-row">
            <div className="form-group half"><label>Protein</label><input name="protein" value={formData.protein} onChange={handleChange} /></div>
            <div className="form-group half"><label>%</label><input name="proteinPercent" value={formData.proteinPercent} onChange={handleChange} /></div>
          </div>

          <div className="form-row">
            <div className="form-group"><label>Vit D</label><input name="vitD" value={formData.vitD} onChange={handleChange} /></div>
            <div className="form-group"><label>Calcium</label><input name="calcium" value={formData.calcium} onChange={handleChange} /></div>
            <div className="form-group"><label>Iron</label><input name="iron" value={formData.iron} onChange={handleChange} /></div>
          </div>
        </div>

        <div className="preview-panel">
          <div className="preview-label">Live Preview (80mm x 100mm)</div>
          <div className="preview-canvas">
            <Sticker ref={stickerRef} data={formData} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
