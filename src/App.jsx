import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('my');
  const [isLoading, setIsLoading] = useState(false);

  const handleSwap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;
    setIsLoading(true);
    setTranslatedText('');
    
    try {
      // Using MyMemory translation API (Free Tier)
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText)}&langpair=${sourceLang}|${targetLang}`;
      const response = await axios.get(url);
      
      if (response.data && response.data.responseData) {
        setTranslatedText(response.data.responseData.translatedText);
      } else {
        setTranslatedText('Translation failed. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setTranslatedText('Error connecting to translation service. 🙈');
    } finally {
      setIsLoading(false);
    }
  };

  const getLanguageName = (code) => {
    return code === 'en' ? 'English' : 'မြန်မာ (Burmese)';
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="title-wrapper">
          <span className="icon-translate">🌍</span>
          <h1>MT Live Translator</h1>
        </div>
        <p className="subtitle">Real-time Machine Translation (English & Burmese) for Ko Ko</p>
      </header>

      <main className="container">
        <div className="translator-card">
          {/* Language Selection Row */}
          <div className="lang-controls">
            <div className="lang-badge">
              <span className="lang-label">From:</span>
              <span className="lang-name">{getLanguageName(sourceLang)}</span>
            </div>
            
            <button className="btn-swap" onClick={handleSwap} title="Swap Languages">
              ⇄
            </button>
            
            <div className="lang-badge">
              <span className="lang-label">To:</span>
              <span className="lang-name">{getLanguageName(targetLang)}</span>
            </div>
          </div>

          {/* Text Areas Row */}
          <div className="text-areas-grid">
            <div className="text-area-wrapper">
              <textarea
                className="input-box source-box"
                placeholder={`Type ${getLanguageName(sourceLang)} here...`}
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
              />
            </div>
            
            <div className="text-area-wrapper">
              <textarea
                className="input-box target-box"
                placeholder={isLoading ? 'Translating...' : 'Translation will appear here...'}
                value={translatedText}
                readOnly
              />
              {isLoading && <div className="loader-overlay"><div className="spinner"></div></div>}
            </div>
          </div>

          {/* Action Row */}
          <div className="action-row">
            <button 
              className="btn-translate" 
              onClick={handleTranslate} 
              disabled={!sourceText.trim() || isLoading}
            >
              <span className="btn-icon">✨</span>
              {isLoading ? 'Translating...' : 'Translate Now'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;