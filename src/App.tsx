import React, { useState, useRef } from 'react';
import { initialData } from './data';
import type { ResumeData } from './types';
import { ResumePreview } from './components/ResumePreview';
import { EditorForm } from './components/EditorForm';
import { useReactToPrint } from 'react-to-print';
import { Download, Plus, X } from 'lucide-react';

function App() {
  const [data, setData] = useState<ResumeData>(initialData);
  const [editSection, setEditSection] = useState<{ section: keyof ResumeData; id?: string } | null>(null);
  
  const componentRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `${data.personalInfo.name}_AI产品经理简历`,
    pageStyle: `
      @page {
        size: A4;
        margin: 0mm !important; /* 这个0毫米是最核心的，它告诉浏览器没有任何地方可以放你的破网址和时间 */
      }
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    `
  });

  const handleEdit = (section: keyof ResumeData, id?: string) => {
    setEditSection({ section, id });
  };

  const closeEditor = () => {
    setEditSection(null);
  };

  const handleSave = (newData: Partial<ResumeData>) => {
    setData({ ...data, ...newData });
    closeEditor();
  };

  const handleReorder = (newOrder: string[]) => {
    setData(prev => ({ ...prev, sectionOrder: newOrder }));
  };

  const handleAdd = (section: keyof ResumeData) => {
    const newId = `item_${Date.now()}`;
    let newItem: any = { id: newId };
    if (section === 'skills') newItem = { ...newItem, category: '', description: '' };
    else if (section === 'projects') newItem = { ...newItem, name: '', role: '', startDate: '', endDate: '', background: '', actions: [''], results: [''] };
    else if (section === 'experience') newItem = { ...newItem, company: '', role: '', startDate: '', endDate: '', achievements: [''] };
    else if (section === 'education') newItem = { ...newItem, school: '', degree: '', major: '', startDate: '', endDate: '' };
    
    setData(prev => ({
      ...prev,
      [section]: [...(prev[section] as any[]), newItem]
    }));
    setEditSection({ section, id: newId });
  };

  const handleAddCustomSection = () => {
    const newId = `custom_${Date.now()}`;
    const newSection = { 
      id: newId, 
      sectionTitle: '自定义模块', 
      items: [
        { id: `item_${Date.now()}`, title: '', subtitle: '', date: '', details: [''] }
      ] 
    };
    setData(prev => ({
      ...prev,
      customSections: [...prev.customSections, newSection as any],
      sectionOrder: [...prev.sectionOrder, newId]
    }));
    setEditSection({ section: 'customSections', id: newId });
  };

  const handleDeleteCustomSection = (id: string) => {
    setData(prev => ({
      ...prev,
      customSections: prev.customSections.filter(s => s.id !== id),
      sectionOrder: prev.sectionOrder.filter(s => s !== id)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans pb-20">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm sticky top-0 z-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-900 text-white flex items-center justify-center font-bold rounded">AI</div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">AI PM Resume Builder</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleAddCustomSection}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            >
              <Plus size={16} />
              新增模块
            </button>
            <button
              onClick={() => handlePrint()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            >
              <Download size={16} />
              导出 PDF
            </button>
          </div>
        </div>
      </header>

      {/* 主工作区 */}
      <main className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center">
        <div className="mb-6 text-center no-print">
          <h2 className="text-2xl font-bold text-gray-900">沉浸式编辑模式</h2>
          <p className="text-gray-500 mt-2">将鼠标悬停在简历对应模块上，可以点击修改内容，或拖拽左侧的图标调整模块顺序</p>
        </div>
        
        {/* 简历预览区域 */}
        <div className="relative print:m-0 print:p-0">
          <ResumePreview 
            ref={componentRef} 
            data={data} 
            onEdit={handleEdit} 
            onReorder={handleReorder}
            onAdd={handleAdd}
            onDeleteCustomSection={handleDeleteCustomSection}
          />
        </div>
      </main>

      {/* 编辑弹窗 */}
      {editSection && (
        <div className="fixed inset-0 z-50 overflow-y-auto no-print">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true" onClick={closeEditor}>
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full relative z-10">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    编辑模块内容
                  </h3>
                  <button onClick={closeEditor} className="text-gray-400 hover:text-gray-500">
                    <X size={24} />
                  </button>
                </div>
                
                <div className="mt-2">
                  <EditorForm 
                    section={editSection.section} 
                    itemId={editSection.id} 
                    data={data} 
                    onSave={handleSave}
                    onCancel={closeEditor}
                  />
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="submit"
                  form="editor-form"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-gray-900 text-base font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  保存修改
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={closeEditor}
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;