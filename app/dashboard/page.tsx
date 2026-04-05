'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Facebook, CheckCircle2, MessageCircle, Send, ChevronRight, Image as ImageIcon, LogOut } from 'lucide-react';
import Link from 'next/link';

// Mock Data for demonstration
const MOCK_PAGES = [
  { id: '1', name: 'Kurd 24 News', followers: '120K' },
  { id: '2', name: 'Kurd 24 Sport', followers: '45K' },
];

const MOCK_POSTS = [
  { id: 'p1', message: 'ڤیدیۆی نوێ: کورتەی یارییەکانی ئەمڕۆ...', date: '2 hours ago', likes: 342, comments: 56 },
  { id: 'p2', message: 'هەواڵی بەپەلە: گۆڕانکاری لە کەشوهەوا...', date: '5 hours ago', likes: 1205, comments: 230 },
  { id: 'p3', message: 'پرسیاری ڕۆژ: ئایا تۆ لەگەڵ ئەم بڕیارەیت؟', date: '1 day ago', likes: 890, comments: 412 },
];

export default function Dashboard() {
  const [step, setStep] = useState(1);
  const [appId, setAppId] = useState('');
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  
  const [replyText, setReplyText] = useState('');
  const [dmText, setDmText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin is from AI Studio preview or localhost
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        // In a real app, you would extract the access_token from event.data.url hash
        // and fetch the user's pages from Facebook Graph API.
        console.log('Facebook Login Success:', event.data.url);
        setStep(2);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleConnectFacebook = () => {
    if (!appId) {
      alert('تکایە سەرەتا Facebook App ID بنووسە');
      return;
    }
    
    const redirectUri = `${window.location.origin}/auth/callback`;
    const authUrl = `https://www.facebook.com/v19.0/dialog/oauth?client_id=${appId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=pages_show_list,pages_messaging,pages_read_engagement&response_type=token`;
    
    const authWindow = window.open(authUrl, 'fb_login', 'width=600,height=700');
    
    if (!authWindow) {
      alert('تکایە ڕێگە بدە بە Pop-up بۆ ئەوەی پەنجەرەی فەیسبووک بکرێتەوە.');
    }
  };

  const handleSaveRule = () => {
    setIsSaving(true);
    // Simulate saving to database
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => {
        setIsSaved(false);
        // Reset or go back to posts
        setStep(3);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-bold text-2xl text-gray-900">Kurd</span>
          <span className="font-bold text-2xl text-blue-600">24</span>
        </div>
        <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">چوونەدەرەوە</span>
        </Link>
      </header>

      <div className="max-w-4xl mx-auto p-6 md:p-12">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">داشبۆردی کۆنترۆڵ</h1>
          <p className="text-gray-500 mt-2">لێرەوە دەتوانیت وەڵامی ئۆتۆماتیکی بۆ پۆستەکانت دابنێیت بەبێ بەکارهێنانی زیرەکی دەستکرد.</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-12 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          {[
            { num: 1, title: 'بەستنەوە' },
            { num: 2, title: 'پەیج' },
            { num: 3, title: 'پۆست' },
            { num: 4, title: 'وەڵامەکان' }
          ].map((s, i) => (
            <div key={s.num} className="flex items-center flex-shrink-0">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold transition-colors ${
                step >= s.num ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'
              }`}>
                {step > s.num ? <CheckCircle2 className="w-6 h-6" /> : s.num}
              </div>
              <span className={`mr-3 font-medium ${step >= s.num ? 'text-gray-900' : 'text-gray-400'}`}>
                {s.title}
              </span>
              {i < 3 && <ChevronRight className="w-5 h-5 mx-4 text-gray-300 transform rotate-180" />}
            </div>
          ))}
        </div>

        {/* Step 1: Connect Facebook */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Facebook className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">بەستنەوەی هەژماری فەیسبووک</h2>
            <p className="text-gray-500 mb-6 max-w-md mx-auto leading-relaxed">
              بۆ دەستپێکردن، پێویستە هەژمارەکەت ببەستیتەوە بۆ ئەوەی بتوانین پەیجەکانت ببینین و وەڵامەکان چالاک بکەین.
            </p>
            
            <div className="max-w-sm mx-auto mb-8 text-right">
              <label className="block text-sm font-bold text-gray-700 mb-2">Facebook App ID</label>
              <input 
                type="text" 
                value={appId}
                onChange={(e) => setAppId(e.target.value)}
                placeholder="نموونە: 123456789012345"
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-left"
                dir="ltr"
              />
              <p className="text-xs text-gray-400 mt-2">پێویستە ئەپێکت هەبێت لە Facebook Developer بۆ وەرگرتنی ئەم کۆدە.</p>
            </div>

            <button 
              onClick={handleConnectFacebook}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center mx-auto gap-3 shadow-lg shadow-blue-600/20"
            >
              <Facebook className="w-6 h-6" />
              بەستنەوەی فەیسبووک
            </button>
          </motion.div>
        )}

        {/* Step 2: Select Page */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">پەیجێک هەڵبژێرە</h2>
            <div className="grid gap-4">
              {MOCK_PAGES.map(page => (
                <div 
                  key={page.id}
                  onClick={() => { setSelectedPage(page.id); setStep(3); }}
                  className="flex items-center justify-between p-6 border-2 border-gray-100 rounded-2xl hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                      <Facebook className="w-7 h-7 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{page.name}</h3>
                      <p className="text-gray-500 text-sm">{page.followers} فۆڵۆوەر</p>
                    </div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 transform rotate-180" />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Select Post */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">پۆستێک هەڵبژێرە بۆ چالاککردن</h2>
              <button onClick={() => setStep(2)} className="text-blue-600 hover:underline text-sm font-medium">
                گۆڕینی پەیج
              </button>
            </div>
            <div className="grid gap-4">
              {MOCK_POSTS.map(post => (
                <div 
                  key={post.id}
                  onClick={() => { setSelectedPost(post.id); setStep(4); }}
                  className="p-5 border-2 border-gray-100 rounded-2xl hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all"
                >
                  <p className="font-medium text-gray-900 mb-4 text-lg">{post.message}</p>
                  <div className="flex items-center gap-6 text-gray-500 text-sm">
                    <span className="flex items-center gap-2"><ImageIcon className="w-4 h-4"/> وێنە/ڤیدیۆ</span>
                    <span className="flex items-center gap-2"><MessageCircle className="w-4 h-4"/> {post.comments} کۆمێنت</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 4: Configure Replies */}
        {step === 4 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">دانانی وەڵامەکان</h2>
                <p className="text-gray-500 mt-1">ئەو نامە و کۆمێنتە بنووسە کە دەتەوێت بۆ خەڵک بڕوات.</p>
              </div>
              <button onClick={() => setStep(3)} className="text-blue-600 hover:underline text-sm font-medium">
                گۆڕینی پۆست
              </button>
            </div>

            <div className="space-y-8">
              {/* Comment Reply */}
              <div>
                <label className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-3">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                  وەڵامی کۆمێنت (Public Reply)
                </label>
                <p className="text-gray-500 text-sm mb-3">ئەمە وەک ڕیپلەیەک بۆ کۆمێنتی کەسەکە دەنووسرێت.</p>
                <textarea 
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="بۆ نموونە: سڵاو بەڕێز، نامەمان بۆ ناردیت لە دایرێکت..."
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none h-32 text-gray-900 bg-gray-50"
                />
              </div>

              {/* Private Message */}
              <div>
                <label className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-3">
                  <Send className="w-5 h-5 text-green-600" />
                  نامەی تایبەت (Direct Message)
                </label>
                <p className="text-gray-500 text-sm mb-3">ئەم نامەیە ڕاستەوخۆ دەچێتە مەسنجەری کەسەکە.</p>
                <textarea 
                  value={dmText}
                  onChange={(e) => setDmText(e.target.value)}
                  placeholder="بۆ نموونە: سڵاو، زانیاری تەواو دەربارەی بابەتەکە ئەمەیە..."
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none h-40 text-gray-900 bg-gray-50"
                />
              </div>

              {/* Save Button */}
              <button 
                onClick={handleSaveRule}
                disabled={!replyText || !dmText || isSaving}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                  (!replyText || !dmText) ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 
                  isSaved ? 'bg-green-500 text-white' :
                  'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20'
                }`}
              >
                {isSaving ? (
                  <span className="animate-pulse">خەریکی خەزنکردنە...</span>
                ) : isSaved ? (
                  <>
                    <CheckCircle2 className="w-6 h-6" />
                    بە سەرکەوتوویی چالاک کرا!
                  </>
                ) : (
                  'سەیڤ کردن و چالاککردن'
                )}
              </button>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
