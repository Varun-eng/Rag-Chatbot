import React, { useState, useRef } from 'react';
import { uploadDocument, deleteDocument } from '../services/api';

const DocumentManager = ({ documents, onDocumentChange }) => {
    const [search, setSearch] = useState('');
    const [uploading, setUploading] = useState(false);
    const [showUpload, setShowUpload] = useState(false);
    const fileInputRef = useRef(null);

    const filteredDocs = documents.filter(doc =>
        doc.filename?.toLowerCase().includes(search.toLowerCase())
    );

    const handleUpload = async (files) => {
        setUploading(true);
        try {
            for (const file of files) {
                await uploadDocument(file);
            }
            onDocumentChange();
        } catch (error) {
            console.error('Upload error:', error);
        } finally {
            setUploading(false);
            setShowUpload(false);
        }
    };

    const handleDelete = async (docId) => {
        if (window.confirm('Delete this document?')) {
            try {
                await deleteDocument(docId);
                onDocumentChange();
            } catch (error) {
                console.error('Delete error:', error);
            }
        }
    };

    return (
        <div className="flex-1 flex flex-col overflow-hidden">
            {/* Toolbar */}
            <div className="flex-shrink-0 px-4 py-3 border-b border-[rgba(255,255,255,0.08)] flex gap-2.5 items-center">
                <div className="flex-1 bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-lg flex items-center px-3 py-1.5 gap-2 transition-colors focus-within:border-[#8b5cf6]">
                    <span className="text-[15px]">🔍</span>
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search documents by name, topic, date..."
                        className="flex-1 bg-transparent border-none outline-none text-[#f8fafc] text-[12.5px] font-sans placeholder:text-[#64748b]"
                    />
                </div>
                <button
                    className="bg-gradient-to-br from-[#7c3aed] to-[#0891b2] border-none rounded-lg px-4 py-2 text-white text-[12.5px] font-semibold cursor-pointer transition-all shadow-[0_0_24px_rgba(109,40,217,0.45)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(109,40,217,0.5)] font-sans whitespace-nowrap"
                    onClick={() => setShowUpload(!showUpload)}
                >
                    + Upload
                </button>
                <button className="bg-transparent border border-[rgba(255,255,255,0.12)] rounded-lg px-3 py-1.5 text-[#94a3b8] cursor-pointer text-[12px] font-sans transition-all hover:border-[#8b5cf6] hover:text-[#a78bfa]">
                    ☰ Bulk
                </button>
            </div>

            {/* Upload Zone */}
            {showUpload && (
                <div className="mx-4 mb-3 border-[1.5px] border-dashed border-[rgba(109,40,217,0.4)] rounded-xl p-5 text-center cursor-pointer transition-all hover:border-[#8b5cf6] hover:bg-[rgba(109,40,217,0.07)] hover:shadow-[0_0_24px_rgba(109,40,217,0.45)]"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                        e.preventDefault();
                        const files = e.dataTransfer.files;
                        if (files.length) handleUpload(files);
                    }}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.txt,.docx,.md"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                            if (e.target.files?.length) handleUpload(e.target.files);
                            e.target.value = '';
                        }}
                    />
                    <div className="text-[30px] mb-2">📂</div>
                    <div className="font-semibold text-[#cbd5e1] mb-1">{uploading ? 'Uploading...' : 'Drop files here or click to browse'}</div>
                    <div className="text-[11px] text-[#64748b]">PDF, TXT, DOCX, MD · Max 50MB each</div>
                </div>
            )}

            {/* Document List */}
            <div className="flex-1 overflow-y-auto px-4 pb-4">
                {filteredDocs.map((doc, idx) => (
                    <div key={doc.id || idx} className="bg-[#141b2d] border border-[rgba(255,255,255,0.08)] rounded-xl p-3 flex items-center gap-3 transition-all mb-2 hover:border-[rgba(109,40,217,0.3)] hover:shadow-[0_0_24px_rgba(109,40,217,0.45)] hover:-translate-y-0.5">
                        <div className={`w-[38px] h-[38px] rounded-lg flex items-center justify-center text-[18px] flex-shrink-0 bg-[${doc.color || '#7c3aed'}22]`}>
                            {doc.icon || '📄'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-[13px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis mb-0.5">{doc.filename}</div>
                            <div className="text-[11px] text-[#64748b] mb-1">{doc.chunks || 0} chunks</div>
                            <div className="h-0.5 bg-[#151d2e] rounded overflow-hidden">
                                <div className="h-full rounded bg-gradient-to-r from-[#7c3aed] to-[#22d3ee] transition-[width]" style={{ width: doc.status === 'ready' ? '100%' : '58%' }} />
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[20px] text-[11px] font-medium border ${doc.status === 'ready'
                                    ? 'bg-[rgba(16,185,129,0.15)] text-[#34d399] border-[rgba(16,185,129,0.2)]'
                                    : 'bg-[rgba(245,158,11,0.15)] text-[#fcd34d] border-[rgba(245,158,11,0.2)]'
                                }`}>
                                {doc.status === 'ready' ? '✓ Ready' : '⟳ Processing'}
                            </span>
                            <div className="flex gap-1">
                                <button className="bg-transparent border border-[rgba(255,255,255,0.08)] rounded px-1.5 py-0.5 text-[#64748b] cursor-pointer text-[12px] flex items-center justify-center transition-all hover:border-[#8b5cf6] hover:text-[#a78bfa] w-[27px] h-[27px]">
                                    👁
                                </button>
                                <button className="bg-transparent border border-[rgba(255,255,255,0.08)] rounded px-1.5 py-0.5 text-[#64748b] cursor-pointer text-[12px] flex items-center justify-center transition-all hover:border-[#ef4444] hover:text-[#ef4444] w-[27px] h-[27px]"
                                    onClick={() => doc.id && handleDelete(doc.id)}
                                >
                                    🗑
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DocumentManager;