import React, { useState, useEffect, useRef } from "react";
import { FaRegNewspaper, FaFolderOpen, FaStar, FaArchive, FaDownload, FaExpand } from "react-icons/fa";
import FlipbookViewer from "./FlipbookViewer";
import axios from "axios";

const Magazine = () => {
  const [magazines, setMagazines] = useState([]);
  const [activeMagazine, setActiveMagazine] = useState(null);
  const [loading, setLoading] = useState(true);
  const viewerRef = useRef(null);

  // Fetch magazines from backend
  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_URL || "https://e-volve-backend.onrender.com";
        const res = await axios.get(`${API_BASE}/auth/magazines/EVolve`);
        const data = res.data;
        if (Array.isArray(data)) {
          if (data.length > 0) {
            setMagazines(data);
            setActiveMagazine(data[0]);
          }
        } else {
          console.warn("Expected an array of magazines, got:", typeof data);
        }
      } catch (error) {
        console.error("Failed to fetch magazines", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMagazines();
  }, []);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      viewerRef.current?.requestFullscreen().catch(err => {
        console.error("Error attempting to enable fullscreen:", err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const getThumbnailUrl = (mag) => {
    if (mag.coverImageUrl) return mag.coverImageUrl;
    if (mag.pdfUrl) return mag.pdfUrl.replace(/\.pdf$/i, '.jpg');
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white px-4 py-12 pt-25">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900">
            e-Volve Digital Edition
          </h1>
          <p className="mt-3 text-lg font-medium text-slate-600">
            Learn. Grow. Lead.
          </p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-indigo-600" />
        </div>

        {/* Magazine Reader Layout */}
        <div className="mb-12 flex flex-col lg:flex-row gap-8">

          <div className="lg:w-3/4 flex flex-col">
            <div
              ref={viewerRef}
              className="overflow-hidden rounded-3xl border-4 border-white bg-slate-200 shadow-2xl transition-all hover:shadow-indigo-200/50 flex-grow relative group flex flex-col"
            >

              {activeMagazine && (
                <button
                  onClick={toggleFullScreen}
                  className="absolute top-4 right-4 z-50 bg-slate-800/60 hover:bg-indigo-600 text-white p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                  title="Toggle Full Screen"
                >
                  <FaExpand size={18} />
                </button>
              )}

              {loading ? (
                <div className="flex items-center justify-center min-h-[500px] flex-grow">
                  <p className="text-xl font-bold text-slate-500 animate-pulse">Loading Magazines...</p>
                </div>
              ) : magazines.length === 0 ? (
                <div className="flex items-center justify-center min-h-[500px] flex-grow">
                  <p className="text-xl font-bold text-slate-500">No Magazines Published Yet.</p>
                </div>
              ) : activeMagazine ? (
                <div className="w-full h-full min-h-[500px] flex-grow" onDoubleClick={toggleFullScreen}>
                  <FlipbookViewer pdfUrl={activeMagazine.pdfUrl} />
                </div>
              ) : null}

              <div className="bg-white p-4 text-center shrink-0">
                <p className="text-sm font-medium text-slate-500">
                  Tip: Double-click or use the expand button to view in full screen. Use arrow keys or swipe to turn pages.
                </p>
              </div>
            </div>
          </div>

          {/* Magazine Tiles (Right) */}
          <div className="lg:w-1/4 flex flex-col gap-4">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Available Editions</h3>
            <div className="grid grid-cols-3 lg:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-2 pb-2 custom-scrollbar">
              {magazines.map((mag) => {
                const thumbnailUrl = getThumbnailUrl(mag);
                return (
                  <div
                    key={mag._id}
                    onClick={() => setActiveMagazine(mag)}
                    className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all hover:scale-105 hover:shadow-lg flex flex-col ${activeMagazine?._id === mag._id ? 'border-indigo-600 shadow-md scale-105' : 'border-transparent bg-white shadow-sm'
                      }`}
                  >
                    {thumbnailUrl ? (
                      <img
                        src={thumbnailUrl}
                        alt={mag.title}
                        className="w-full h-32 lg:h-24 object-cover object-top border-b"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className="w-full h-32 lg:h-24 bg-gradient-to-tr from-indigo-500 to-purple-500 border-b flex items-center justify-center text-white font-bold text-2xl" style={{ display: thumbnailUrl ? 'none' : 'flex' }}>
                      {mag.title.charAt(0)}
                    </div>
                    <div className="p-2 text-center bg-slate-50 flex-grow flex items-center justify-center">
                      <p className="text-xs font-semibold text-slate-800 line-clamp-2">{mag.title}</p>
                    </div>
                  </div>
                );
              })}
              {!loading && magazines.length === 0 && (
                <p className="text-slate-400 text-sm italic col-span-2 text-center mt-4">Empty</p>
              )}
            </div>
          </div>

        </div>

        {/* Magazine Options */}
        <div className="grid gap-6 sm:grid-cols-2">

          <div className="group rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <FaRegNewspaper className="text-indigo-600" /> Current Issue
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Explore the latest edition of e-Volve with fresh insights and stories.
            </p>
          </div>

          <div className="group rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <FaFolderOpen className="text-indigo-600" /> Previous Issues
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Catch up on past editions and timeless content.
            </p>
          </div>

          <div className="group rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <FaStar className="text-indigo-600" /> Special Editions
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Hand-picked special issues curated by our editors.
            </p>
          </div>

          <div className="group rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <FaArchive className="text-indigo-600" /> Archive
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Browse our complete archive of published magazines.
            </p>
          </div>
        </div>

        {/* Download CTA */}
        {activeMagazine && (
          <div className="mt-12 rounded-2xl bg-indigo-600 p-8 text-center text-white shadow-lg">
            <h3 className="flex items-center justify-center gap-2 text-2xl font-bold">
              <FaDownload /> Download {activeMagazine.title}
            </h3>
            <p className="mt-2 text-indigo-100">
              Get this magazine in PDF format and read offline.
            </p>

            <a
              href={activeMagazine.pdfUrl}
              download
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 transition hover:scale-105 hover:bg-indigo-50"
            >
              <FaDownload /> Download Now
            </a>
          </div>
        )}

      </div>
    </div>
  );
};

export default Magazine;