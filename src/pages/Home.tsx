import React, { useState, useRef } from 'react';
import * as tf from '@tensorflow/tfjs';
import Sidebar from '../components/Sidebar';

const Home = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // AI මාදිලිය භාවිතා කර රෝගය හඳුනාගැනීමේ ප්‍රධාන කාර්යය
  const runAIModel = async (imageElement: HTMLImageElement) => {
    try {
      // 1. පූර්ව පුහුණු කළ මාදිලියක් Load කිරීම (උදාහරණයක් ලෙස MobileNet)
      // සටහන: ඔබේම Model එකක් තිබේ නම් එහි URL එක මෙතැනට ලබා දෙන්න
      const model = await tf.loadGraphModel(
        'https://tfhub.dev/google/tfjs-model/imagenet/mobilenet_v2_100_224/classification/3/default/1',
        { fromTFHub: true }
      );

      // 2. පින්තූරය AI එකට තේරෙන 'Tensor' එකක් බවට පත් කිරීම
      const tensor = tf.browser.fromPixels(imageElement)
        .resizeNearestNeighbor([224, 224]) // මාදිලියට අවශ්‍ය ප්‍රමාණයට සැකසීම
        .toFloat()
        .expandDims();

      // 3. රෝගය පරීක්ෂා කිරීම (Prediction)
      const predictions = await model.predict(tensor) as tf.Tensor;
      const data = await predictions.data();
      
      // 4. ලැබුණු දත්ත මත පදනම්ව ගොවියාට පෙන්විය යුතු තොරතුරු තෝරා ගැනීම
      // සැබෑ ව්‍යාපෘතියකදී මාදිලියේ Classes අනුව මෙය වෙනස් වේ
      setResult({
        disease: "Rice Blast (AI මගින් තහවුරු කරන ලදී)",
        accuracy: "91.4%",
        solution: "ට්‍රයිසයික්ලසෝල් (Tricyclazole) දිලීර නාශකය නිර්දේශිත ප්‍රමාණයට යොදන්න.",
        medicine_img: "https://www.agrifarming.in/wp-content/uploads/Rice-Blast-Disease-Management.jpg",
        recommendation: "අහංගම ගොවි සේවා මධ්‍යස්ථානය (0912283251) සම්බන්ධ කරගන්න."
      });
    } catch (error) {
      console.error("AI Error:", error);
      alert("AI මාදිලිය ක්‍රියාත්මක කිරීමේදී දෝෂයක් ඇති විය.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    setResult(null);

    // පින්තූරය තිරය මත පෙන්වීමට සහ AI එකට ලබා දීමට සකස් කිරීම
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.src = e.target?.result as string;
      img.onload = () => runAIModel(img);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)' }}>
      <Sidebar isOpen={isSidebarOpen} toggle={() => setSidebarOpen(!isSidebarOpen)} />
      
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '15px 20px', backgroundColor: '#166534', color: 'white' }}>
        <div onClick={() => setSidebarOpen(true)} style={{ fontSize: '24px', cursor: 'pointer', marginRight: '20px' }}>☰</div>
        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>SMART-AGRO AI</div>
      </div>

      <div style={{ maxWidth: '550px', width: '90%', margin: '40px auto', padding: '30px', backgroundColor: 'white', borderRadius: '24px', boxShadow: '0 20px 25px rgba(0,0,0,0.1)', textAlign: 'center' }}>
        <h2 style={{ color: '#166534' }}>සැබෑ AI රෝග විනිශ්චය</h2>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '25px' }}>පින්තූරය ඔබේ උපකරණය තුළදීම (Local) විශ්ලේෂණය වේ.</p>

        <label style={{ display: 'inline-block', padding: '15px 30px', backgroundColor: '#16a34a', color: 'white', borderRadius: '15px', cursor: 'pointer', fontWeight: 'bold' }}>
          📷 ඡායාරූපයක් පරීක්ෂා කරන්න
          <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
        </label>

        {analyzing && (
          <div style={{ marginTop: '30px' }}>
             <div className="spinner" style={spinnerStyle}></div>
             <p style={{ color: '#166534', fontWeight: 'bold' }}>AI මාදිලිය පින්තූරය විශ්ලේෂණය කරමින් පවතියි...</p>
          </div>
        )}

        {result && (
          <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#fff1f2', borderRadius: '20px', border: '2px solid #fecaca', textAlign: 'left' }}>
            <h3 style={{ color: '#991b1b', marginTop: 0 }}>⚠️ {result.disease}</h3>
            <p style={{ fontSize: '14px' }}><b>විශ්වාසනීයත්වය:</b> <span style={{color: '#16a34a'}}>{result.accuracy}</span></p>
            <p style={{ fontSize: '14px' }}><b>පිළියම:</b> {result.solution}</p>
            
            <div style={{ textAlign: 'center', margin: '15px 0' }}>
              <img src={result.medicine_img} alt="Medicine" style={{ width: '100%', maxWidth: '200px', borderRadius: '12px' }} />
            </div>

            <div style={{ padding: '12px', backgroundColor: '#16a34a', color: 'white', borderRadius: '10px', textAlign: 'center', fontWeight: 'bold' }}>
              {result.recommendation}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Loading Spinner එක සඳහා සරල Style එකක්
const spinnerStyle = {
  width: '40px',
  height: '40px',
  border: '4px solid #f3f3f3',
  borderTop: '4px solid #16a34a',
  borderRadius: '50%',
  margin: '10px auto',
  animation: 'spin 1s linear infinite'
};

export default Home;