import React, { useState, useEffect } from 'react';
import type { ResumeData, PersonalInfo, Skill, Project, Experience, Education } from '../types';

interface EditorFormProps {
  section: keyof ResumeData;
  itemId?: string;
  data: ResumeData;
  onSave: (newData: Partial<ResumeData>) => void;
  onCancel: () => void;
}

export const EditorForm: React.FC<EditorFormProps> = ({ section, itemId, data, onSave, onCancel }) => {
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (section === 'personalInfo') {
      setFormData(data.personalInfo);
    } else if (Array.isArray(data[section])) {
      const item = (data[section] as any[]).find((i: any) => i.id === itemId);
      setFormData(item || {});
    }
  }, [section, itemId, data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (name: string, index: number, value: string) => {
    setFormData((prev: any) => {
      const newArray = [...prev[name]];
      newArray[index] = value;
      return { ...prev, [name]: newArray };
    });
  };

  const handleAddArrayItem = (name: string) => {
    setFormData((prev: any) => ({
      ...prev,
      [name]: [...(prev[name] || []), '']
    }));
  };

  const handleRemoveArrayItem = (name: string, index: number) => {
    setFormData((prev: any) => {
      const newArray = [...prev[name]];
      newArray.splice(index, 1);
      return { ...prev, [name]: newArray };
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev: any) => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (section === 'personalInfo') {
      onSave({ personalInfo: formData as PersonalInfo });
    } else {
      const newArray = (data[section] as any[]).map(item => 
        item.id === itemId ? formData : item
      );
      onSave({ [section]: newArray });
    }
  };

  const inputClass = "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-900 focus:ring-gray-900 sm:text-sm p-2 border";

  const renderFields = () => {
    switch (section) {
      case 'personalInfo':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">个人照片 (建议尺寸比例 3:4)</label>
              <div className="mt-1 flex items-center gap-4">
                {formData.avatar && (
                  <img src={formData.avatar} alt="预览" className="w-16 h-20 object-cover border border-gray-200 rounded" />
                )}
                <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100" />
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">姓名</label>
              <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">求职意向/Title</label>
              <input type="text" name="title" value={formData.title || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">电话</label>
              <input type="text" name="phone" value={formData.phone || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">邮箱</label>
              <input type="text" name="email" value={formData.email || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">GitHub/作品集</label>
              <input type="text" name="github" value={formData.github || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">个人博客</label>
              <input type="text" name="blog" value={formData.blog || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">专业总结 (Summary)</label>
              <textarea name="summary" rows={4} value={formData.summary || ''} onChange={handleChange} className={inputClass} />
            </div>
          </div>
        );
      case 'customSections':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">模块名称 (一级标题)</label>
              <input type="text" value={formData.sectionTitle || ''} onChange={(e) => setFormData({...formData, sectionTitle: e.target.value})} className={inputClass} />
            </div>
            
            <div className="space-y-4 border-t pt-4">
              <label className="block text-sm font-medium text-gray-700">模块内容</label>
              {(formData.items || []).map((item: any, idx: number) => (
                <div key={item.id} className="p-4 bg-gray-50 border rounded relative">
                  <button type="button" onClick={() => {
                    const newItems = [...formData.items];
                    newItems.splice(idx, 1);
                    setFormData({...formData, items: newItems});
                  }} className="absolute top-2 right-2 text-red-500 text-sm">删除节点</button>
                  
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs text-gray-500">二级标题</label>
                      <input type="text" value={item.title} onChange={(e) => {
                        const newItems = [...formData.items];
                        newItems[idx].title = e.target.value;
                        setFormData({...formData, items: newItems});
                      }} className={inputClass} />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs text-gray-500">时间 (可选)</label>
                      <input type="text" value={item.date} onChange={(e) => {
                        const newItems = [...formData.items];
                        newItems[idx].date = e.target.value;
                        setFormData({...formData, items: newItems});
                      }} className={inputClass} />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs text-gray-500">副标题/角色 (可选)</label>
                      <input type="text" value={item.subtitle} onChange={(e) => {
                        const newItems = [...formData.items];
                        newItems[idx].subtitle = e.target.value;
                        setFormData({...formData, items: newItems});
                      }} className={inputClass} />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">详情描述列表</label>
                    {(item.details || []).map((detail: string, dIdx: number) => (
                      <div key={dIdx} className="flex gap-2 mb-1">
                        <textarea rows={2} value={detail} onChange={(e) => {
                          const newItems = [...formData.items];
                          newItems[idx].details[dIdx] = e.target.value;
                          setFormData({...formData, items: newItems});
                        }} className={inputClass} />
                        <button type="button" onClick={() => {
                          const newItems = [...formData.items];
                          newItems[idx].details.splice(dIdx, 1);
                          setFormData({...formData, items: newItems});
                        }} className="text-red-500 text-xs px-2">删</button>
                      </div>
                    ))}
                    <button type="button" onClick={() => {
                      const newItems = [...formData.items];
                      newItems[idx].details.push('');
                      setFormData({...formData, items: newItems});
                    }} className="text-blue-500 text-xs">+ 添加详情项</button>
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => {
                setFormData({
                  ...formData, 
                  items: [...(formData.items || []), { id: `item_${Date.now()}`, title: '', subtitle: '', date: '', details: [''] }]
                });
              }} className="w-full py-2 border-2 border-dashed border-gray-300 text-gray-500 rounded hover:border-gray-400 hover:text-gray-700">
                + 添加二级节点
              </button>
            </div>
          </div>
        );
      case 'skills':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">技能分类 (如：核心能力/Prompt工程)</label>
              <input type="text" name="category" value={formData.category || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">技能描述</label>
              <textarea name="description" rows={3} value={formData.description || ''} onChange={handleChange} className={inputClass} />
            </div>
          </div>
        );
      case 'projects':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">项目名称</label>
                <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">担任角色</label>
                <input type="text" name="role" value={formData.role || ''} onChange={handleChange} className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">开始时间</label>
                <input type="text" name="startDate" value={formData.startDate || ''} onChange={handleChange} className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">结束时间</label>
                <input type="text" name="endDate" value={formData.endDate || ''} onChange={handleChange} className={inputClass} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">项目背景</label>
              <textarea name="background" rows={2} value={formData.background || ''} onChange={handleChange} className={inputClass} />
            </div>
            
            {/* Actions Array */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">策略与动作 (Actions)</label>
              {(formData.actions || []).map((action: string, idx: number) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input type="text" value={action} onChange={(e) => handleArrayChange('actions', idx, e.target.value)} className={inputClass} />
                  <button type="button" onClick={() => handleRemoveArrayItem('actions', idx)} className="px-2 py-1 text-red-600 hover:bg-red-50 rounded">删除</button>
                </div>
              ))}
              <button type="button" onClick={() => handleAddArrayItem('actions')} className="text-sm text-blue-600 hover:text-blue-800">+ 添加一条策略</button>
            </div>

            {/* Results Array */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">业务收益 (Results)</label>
              {(formData.results || []).map((result: string, idx: number) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input type="text" value={result} onChange={(e) => handleArrayChange('results', idx, e.target.value)} className={inputClass} />
                  <button type="button" onClick={() => handleRemoveArrayItem('results', idx)} className="px-2 py-1 text-red-600 hover:bg-red-50 rounded">删除</button>
                </div>
              ))}
              <button type="button" onClick={() => handleAddArrayItem('results')} className="text-sm text-blue-600 hover:text-blue-800">+ 添加一条收益</button>
            </div>
          </div>
        );
      case 'experience':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">公司名称</label>
                <input type="text" name="company" value={formData.company || ''} onChange={handleChange} className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">职位</label>
                <input type="text" name="role" value={formData.role || ''} onChange={handleChange} className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">开始时间</label>
                <input type="text" name="startDate" value={formData.startDate || ''} onChange={handleChange} className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">结束时间</label>
                <input type="text" name="endDate" value={formData.endDate || ''} onChange={handleChange} className={inputClass} />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">工作成就</label>
              {(formData.achievements || []).map((ach: string, idx: number) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <textarea rows={2} value={ach} onChange={(e) => handleArrayChange('achievements', idx, e.target.value)} className={inputClass} />
                  <button type="button" onClick={() => handleRemoveArrayItem('achievements', idx)} className="px-2 py-1 text-red-600 hover:bg-red-50 rounded">删除</button>
                </div>
              ))}
              <button type="button" onClick={() => handleAddArrayItem('achievements')} className="text-sm text-blue-600 hover:text-blue-800">+ 添加一条成就</button>
            </div>
          </div>
        );
      case 'education':
        return (
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">学校</label>
              <input type="text" name="school" value={formData.school || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">专业</label>
              <input type="text" name="major" value={formData.major || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">学历/学位</label>
              <input type="text" name="degree" value={formData.degree || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">开始时间</label>
              <input type="text" name="startDate" value={formData.startDate || ''} onChange={handleChange} className={inputClass} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">结束时间</label>
              <input type="text" name="endDate" value={formData.endDate || ''} onChange={handleChange} className={inputClass} />
            </div>
          </div>
        );
      default:
        return <div>暂不支持编辑此模块</div>;
    }
  };

  return (
    <form id="editor-form" onSubmit={handleSubmit}>
      <div className="max-h-[60vh] overflow-y-auto px-1 py-2">
        {renderFields()}
      </div>
    </form>
  );
};
