import React, { forwardRef, useState } from 'react';
import type { ResumeData } from '../types';
import { Edit2, GripVertical, Trash2, Plus } from 'lucide-react';

interface Props {
  data: ResumeData;
  onEdit: (section: keyof ResumeData, id?: string) => void;
  onReorder: (newOrder: string[]) => void;
  onAdd: (section: keyof ResumeData) => void;
  onDeleteCustomSection: (id: string) => void;
}

export const ResumePreview = forwardRef<HTMLDivElement, Props>(({ data, onEdit, onReorder, onAdd, onDeleteCustomSection }, ref) => {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedItem(id);
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => {
      if (e.target instanceof HTMLElement) {
        e.target.style.opacity = '0.5';
      }
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setDraggedItem(null);
    if (e.target instanceof HTMLElement) {
      e.target.style.opacity = '1';
    }
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    if (!draggedItem || draggedItem === id) return;
    
    const newOrder = [...data.sectionOrder];
    const draggedIndex = newOrder.indexOf(draggedItem);
    const targetIndex = newOrder.indexOf(id);
    
    newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, draggedItem);
    
    onReorder(newOrder);
  };

  const EditableSection = ({ children, onClick, className = "" }: any) => {
    return (
      <div
        className={`relative group/edit rounded transition-colors duration-200 hover:bg-gray-50 cursor-pointer -mx-4 px-4 py-2 ${className}`}
        onClick={(e) => { e.stopPropagation(); onClick(); }}
      >
        {children}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover/edit:opacity-100 transition-opacity text-gray-400 no-print bg-white px-2 py-1 rounded shadow-sm border border-gray-100 z-10">
          <Edit2 size={18} />
        </div>
      </div>
    );
  };

  const DraggableSection = ({ id, onEditClick, onDeleteClick, onAddClick, children, className = "" }: any) => {
    return (
      <div
        draggable
        onDragStart={(e) => handleDragStart(e, id)}
        onDragEnd={handleDragEnd}
        onDragOver={(e) => handleDragOver(e, id)}
        className={`relative group/drag ${className}`}
      >
        {children}
        <div className="absolute right-0 top-0 opacity-0 group-hover/drag:opacity-100 transition-opacity text-gray-400 no-print flex gap-2 items-center z-10 bg-white px-2 py-1 rounded shadow-sm border border-gray-100">
          <div className="cursor-grab hover:text-gray-900 active:cursor-grabbing" title="拖拽排序">
            <GripVertical size={18} />
          </div>
          {onAddClick && (
            <div className="cursor-pointer hover:text-blue-600 text-blue-500" onClick={onAddClick} title="新增一项">
              <Plus size={18} />
            </div>
          )}
          {onEditClick && (
            <div className="cursor-pointer hover:text-gray-900" onClick={onEditClick} title="编辑">
              <Edit2 size={18} />
            </div>
          )}
          {onDeleteClick && (
            <div className="cursor-pointer hover:text-red-600 text-red-400" onClick={onDeleteClick} title="删除">
              <Trash2 size={18} />
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case 'summary':
        if (!data.personalInfo.summary) return null;
        return (
          <DraggableSection key="summary" id="summary" onEditClick={() => onEdit('personalInfo')} className="mb-5 page-break-inside-avoid">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1 section-title">
              专业总结 / Summary
            </h2>
            <p className="text-gray-700 text-justify">{data.personalInfo.summary}</p>
          </DraggableSection>
        );

      case 'skills':
        return (
          <DraggableSection key="skills" id="skills" onAddClick={() => onAdd('skills')} className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1 section-title">
              AI 核心技能 / AI Competencies
            </h2>
            {data.skills.length === 0 && <div className="text-gray-400 text-sm italic no-print py-2">暂无内容，请点击右上角 + 添加</div>}
            {data.skills.map((skill) => (
              <EditableSection key={skill.id} onClick={() => onEdit('skills', skill.id)} className="!py-1 keep-together">
                <p className="text-gray-700">
                  <strong className="text-gray-900 mr-2">{skill.category}:</strong>
                  {skill.description}
                </p>
              </EditableSection>
            ))}
          </DraggableSection>
        );

      case 'projects':
        return (
          <DraggableSection key="projects" id="projects" onAddClick={() => onAdd('projects')} className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1 section-title">
              AI 项目经历 / AI Projects
            </h2>
            {data.projects.length === 0 && <div className="text-gray-400 text-sm italic no-print py-2">暂无内容，请点击右上角 + 添加</div>}
            {data.projects.map((proj) => (
              <EditableSection key={proj.id} onClick={() => onEdit('projects', proj.id)} className="mb-4 !py-1">
                <div className="flex justify-between items-baseline mb-1 keep-together">
                  <h3 className="font-bold text-[11pt] text-gray-900">{proj.name}</h3>
                  <span className="text-gray-600 text-[9pt]">{proj.startDate} - {proj.endDate}</span>
                </div>
                <div className="mb-1 text-[9.5pt] font-medium text-gray-800">
                  角色: {proj.role}
                </div>
                <div className="text-gray-700 mb-1">
                  <strong>背景:</strong> {proj.background}
                </div>
                <div className="text-gray-700 mb-1">
                  <strong>策略与动作 (Action):</strong>
                  <ul className="list-disc list-outside ml-4 mt-0.5 space-y-0.5">
                    {proj.actions.map((action, idx) => (
                      <li key={idx} className="keep-together">{action}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-gray-700">
                  <strong>业务收益 (Result):</strong>
                  <ul className="list-disc list-outside ml-4 mt-0.5 space-y-0.5">
                    {proj.results.map((res, idx) => (
                      <li key={idx} className="keep-together">{res}</li>
                    ))}
                  </ul>
                </div>
              </EditableSection>
            ))}
          </DraggableSection>
        );

      case 'experience':
        return (
          <DraggableSection key="experience" id="experience" onAddClick={() => onAdd('experience')} className="mb-5">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1 section-title">
              工作经历 / Work Experience
            </h2>
            {data.experience.length === 0 && <div className="text-gray-400 text-sm italic no-print py-2">暂无内容，请点击右上角 + 添加</div>}
            {data.experience.map((exp) => (
              <EditableSection key={exp.id} onClick={() => onEdit('experience', exp.id)} className="mb-3 !py-1">
                <div className="flex justify-between items-baseline mb-1 keep-together">
                  <h3 className="font-bold text-[11pt] text-gray-900">{exp.company}</h3>
                  <span className="text-gray-600 text-[9pt]">{exp.startDate} - {exp.endDate}</span>
                </div>
                <div className="mb-1 text-[9.5pt] font-medium text-gray-800">
                  职位: {exp.role}
                </div>
                <ul className="list-disc list-outside ml-4 text-gray-700 space-y-0.5">
                  {exp.achievements.map((ach, idx) => (
                    <li key={idx} className="keep-together">{ach}</li>
                  ))}
                </ul>
              </EditableSection>
            ))}
          </DraggableSection>
        );

      case 'education':
        return (
          <DraggableSection key="education" id="education" onAddClick={() => onAdd('education')} className="mb-2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1 section-title">
              教育经历 / Education
            </h2>
            {data.education.length === 0 && <div className="text-gray-400 text-sm italic no-print py-2">暂无内容，请点击右上角 + 添加</div>}
            {data.education.map((edu) => (
              <EditableSection key={edu.id} onClick={() => onEdit('education', edu.id)} className="!py-1 keep-together">
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-gray-900 mr-4">{edu.school}</span>
                    <span className="text-gray-800">{edu.major} | {edu.degree}</span>
                  </div>
                  <span className="text-gray-600 text-[9pt]">{edu.startDate} - {edu.endDate}</span>
                </div>
              </EditableSection>
            ))}
          </DraggableSection>
        );

      default:
        // Handle custom sections
        if (sectionId.startsWith('custom_')) {
          const customSection = data.customSections.find(s => s.id === sectionId);
          if (!customSection) return null;
          return (
            <DraggableSection 
              key={sectionId} 
              id={sectionId} 
              onEditClick={() => onEdit('customSections', sectionId)}
              onDeleteClick={() => onDeleteCustomSection(sectionId)}
              className="mb-5"
            >
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-2 border-b border-gray-300 pb-1 section-title">
                {customSection.sectionTitle}
              </h2>
              {customSection.items.length === 0 && <div className="text-gray-400 text-sm italic no-print py-2">暂无内容，请点击右上角编辑添加</div>}
              {customSection.items.map(item => (
                <div key={item.id} className="mb-3 !py-1 keep-together">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-[11pt] text-gray-900">{item.title}</h3>
                    {item.date && <span className="text-gray-600 text-[9pt]">{item.date}</span>}
                  </div>
                  {item.subtitle && (
                    <div className="mb-1 text-[9.5pt] font-medium text-gray-800">
                      {item.subtitle}
                    </div>
                  )}
                  {item.details && item.details.length > 0 && (
                    <ul className="list-disc list-outside ml-4 text-gray-700 space-y-0.5 mt-1">
                      {item.details.map((detail, idx) => detail ? <li key={idx} className="keep-together">{detail}</li> : null)}
                    </ul>
                  )}
                </div>
              ))}
            </DraggableSection>
          );
        }
        return null;
    }
  };

  return (
    <div
      ref={ref}
      className="resume-container bg-white shadow-xl mx-auto w-[210mm] min-h-[297mm] p-[20mm] text-[10.5pt] leading-[1.6] text-gray-900 font-sans print:shadow-none print:w-[210mm] print:min-h-0 box-border print:px-[20mm]"
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact'
      }}
    >
      {/* 头部信息 - 始终在最上方 */}
      <div className="relative group rounded transition-colors duration-200 hover:bg-gray-50 cursor-pointer -mx-4 px-4 py-2 mb-6 page-break-inside-avoid" onClick={() => onEdit('personalInfo')}>
        <div className="flex justify-between items-end border-b-2 border-gray-900 pb-3">
          <div className="flex gap-5 items-center">
            {data.personalInfo.avatar && (
              <img src={data.personalInfo.avatar} alt="Profile" className="w-20 h-24 object-cover rounded shadow-sm border border-gray-200" />
            )}
            <div>
              <h1 className="text-3xl font-bold mb-1 tracking-wider">{data.personalInfo.name}</h1>
              <p className="text-lg text-gray-700 font-medium tracking-wide">{data.personalInfo.title}</p>
            </div>
          </div>
          <div className="text-right text-[9pt] text-gray-600 space-y-0.5">
            <p>{data.personalInfo.phone} | {data.personalInfo.email}</p>
            <p>{data.personalInfo.github} | {data.personalInfo.blog}</p>
          </div>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 no-print flex gap-3 items-center bg-white shadow-sm px-2 py-1 rounded border border-gray-100">
          <Edit2 size={18} />
        </div>
      </div>

      {/* 动态渲染可拖拽排序的模块 */}
      {data.sectionOrder.map(renderSection)}
      
    </div>
  );
});

ResumePreview.displayName = 'ResumePreview';