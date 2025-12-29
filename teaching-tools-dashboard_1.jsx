import React, { useState, useEffect } from 'react';
import { FileSpreadsheet, MessageSquare, Users, ExternalLink, Briefcase, Plus, Trash2, Edit2, Save, X, RefreshCw } from 'lucide-react';

const defaultTools = [
  {
    category: "Simulation Tools",
    icon: "Briefcase",
    color: "bg-blue-500",
    items: [
      { name: "PESTEL Threat Matching Game", description: "Interactive threat matching simulation for PESTEL analysis", chatUrl: "https://claude.ai/chat/131b641c-4c2b-478c-bd3c-9c0768e44c89", artifactUrl: "https://claude.ai/chat/131b641c-4c2b-478c-bd3c-9c0768e44c89?artifactId=pestel-threat-matcher", hidden: false },
      { name: "Simulation Builder", description: "Meta-tool for creating custom educational simulations", chatUrl: "https://claude.ai/chat/affc4974-6bc7-410c-91e7-14f7ed34b791", artifactUrl: "https://claude.ai/chat/affc4974-6bc7-410c-91e7-14f7ed34b791?artifactId=simulation_builder", hidden: false },
      { name: "AutoVision Robotaxi Gambit", description: "Strategic decision-making simulation", chatUrl: "https://claude.ai/chat/e2ba4d7c-9bb8-417c-ae55-52b93af3f120", artifactUrl: "https://claude.ai/chat/e2ba4d7c-9bb8-417c-ae55-52b93af3f120?artifactId=autovision-robotaxi", hidden: false },
      { name: "TrendRight Apparel", description: "Fashion retail strategy", chatUrl: "https://claude.ai/chat/8c15572c-e77b-490a-b8f5-00db8759469d", artifactUrl: "https://claude.ai/chat/8c15572c-e77b-490a-b8f5-00db8759469d?artifactId=TrendRight_Apparel_Simulation.jsx", hidden: false },
      { name: "Husky Global - Leadership Succession", description: "Executive succession planning", chatUrl: "https://claude.ai/chat/9532717f-924c-4f95-ab02-24af63829a40", artifactUrl: "https://claude.ai/chat/9532717f-924c-4f95-ab02-24af63829a40?artifactId=globus_succession_sim", hidden: false },
      { name: "NordicFresh AB German Entry", description: "Market entry strategy", chatUrl: "https://claude.ai/chat/704bd190-8394-45ff-97e9-7bf160f495ac", artifactUrl: "https://claude.ai/chat/704bd190-8394-45ff-97e9-7bf160f495ac?artifactId=nordicfresh_simulation", hidden: false },
      { name: "FlowForward Strategy", description: "Executive team consultation", chatUrl: "https://claude.ai/chat/2a125210-f99e-4d31-81bd-9aea37568c86", artifactUrl: "https://claude.ai/chat/2a125210-f99e-4d31-81bd-9aea37568c86?artifactId=flowforward-consultation", hidden: false },
      { name: "NordicFresh-BalticBite", description: "Market entry consultation", chatUrl: "https://claude.ai/chat/9b62d4c5-1482-49db-8b7e-f08585e56c96", artifactUrl: "https://claude.ai/chat/9b62d4c5-1482-49db-8b7e-f08585e56c96?artifactId=nordicfresh-simulation", hidden: false },
      { name: "Educational Sim Builder", description: "Build custom simulations", chatUrl: "https://claude.ai/chat/35ecf030-87a9-4f92-83f8-2fc2fe1a1c9a", artifactUrl: "https://claude.ai/chat/35ecf030-87a9-4f92-83f8-2fc2fe1a1c9a?artifactId=edu-sim-builder", hidden: false },
      { name: "Globus Financial Leadership", description: "Financial services leadership", chatUrl: "https://claude.ai/chat/ba6d0806-812d-44d4-81df-08f47e1dcd8d", artifactUrl: "https://claude.ai/chat/ba6d0806-812d-44d4-81df-08f47e1dcd8d?artifactId=globus_simulation", hidden: false },
      { name: "HomeStyle Restructuring", description: "Corporate restructuring", chatUrl: "https://claude.ai/chat/97ecb597-359f-4a0d-a309-ab490cbdba71", artifactUrl: "https://claude.ai/chat/97ecb597-359f-4a0d-a309-ab490cbdba71?artifactId=homestyle-simulation", hidden: false },
      { name: "Highlands Coffee", description: "Vietnamese coffee expansion", chatUrl: "https://claude.ai/chat/1dfab4fe-fe3d-4063-8fa2-48903c8f5e1a", artifactUrl: "https://claude.ai/chat/1dfab4fe-fe3d-4063-8fa2-48903c8f5e1a?artifactId=highlands-coffee-sim", hidden: false },
      { name: "Industry Lifecycle Exercise", description: "60-min in-class exercise", chatUrl: "https://claude.ai/chat/933653b6-948e-4f8d-ad88-0be42cdb2a88", artifactUrl: "https://claude.ai/chat/933653b6-948e-4f8d-ad88-0be42cdb2a88?artifactId=lifecycle_strategy_exercise", hidden: false },
      { name: "CoffeePeak Optimized", description: "Optimized coffee strategy", chatUrl: "https://claude.ai/chat/339d92bf-43e3-4346-9009-fe107c05c5f7", artifactUrl: "https://claude.ai/chat/339d92bf-43e3-4346-9009-fe107c05c5f7?artifactId=coffeepeak-optimized", hidden: false },
      { name: "FlowForward EU Entry", description: "EU market entry", chatUrl: "https://claude.ai/chat/fc993041-d1ff-43a3-a6e5-37a8d3bf3e63", artifactUrl: "https://claude.ai/chat/fc993041-d1ff-43a3-a6e5-37a8d3bf3e63?artifactId=flowforward_consultation", hidden: false },
      { name: "Coffee Company Sim", description: "Executive consultation", chatUrl: "", artifactUrl: "https://claude.ai/artifacts/8709912a-bfd0-4161-8752-24e60e215bff", hidden: false }
    ]
  },
  {
    category: "Debate Tools",
    icon: "MessageSquare",
    color: "bg-purple-500",
    items: [
      { name: "Debate Assessment Converter", description: "Convert debate formats", chatUrl: "https://claude.ai/chat/0bd8a064-a473-4755-905a-1f03dd8c2f8d", artifactUrl: "https://claude.ai/chat/0bd8a064-a473-4755-905a-1f03dd8c2f8d?artifactId=debate-assessment-converter", hidden: false },
      { name: "Brazil Debate Processor", description: "Brazil assessments", chatUrl: "https://claude.ai/chat/b77a9be9-b6ff-4233-9db3-c233f5092af6", artifactUrl: "https://claude.ai/chat/b77a9be9-b6ff-4233-9db3-c233f5092af6?artifactId=brazil-debate-processor", hidden: false },
      { name: "Debate Feedback Extractor", description: "Extract feedback", chatUrl: "https://claude.ai/chat/acec342a-ed22-4942-a676-0888822296d3", artifactUrl: "https://claude.ai/chat/acec342a-ed22-4942-a676-0888822296d3?artifactId=debate-feedback-analyzer", hidden: false },
      { name: "Debate Spreadsheet Processor", description: "Process spreadsheets", chatUrl: "", artifactUrl: "https://claude.ai/artifacts/2e8f0a55-52b8-41f9-9330-5a4dc0f233ec", hidden: false },
      { name: "Mexico: Fossil Fuels", description: "Fossil fuel arguments", chatUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d", artifactUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d?artifactId=debate_args_mexico", hidden: false },
      { name: "Hungary: Chinese Investment", description: "EV investment arguments", chatUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d", artifactUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d?artifactId=debate_args_hungary", hidden: false },
      { name: "Germany: Immigration", description: "Immigration arguments", chatUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d", artifactUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d?artifactId=debate_args_germany", hidden: false },
      { name: "Brazil: Indigenous Lands", description: "Land policy arguments", chatUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d", artifactUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d?artifactId=debate_args_brazil", hidden: false },
      { name: "Lithuania: E-Voting", description: "E-voting arguments", chatUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d", artifactUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d?artifactId=debate_args_lithuania", hidden: false },
      { name: "Latvia: Conscription", description: "Conscription arguments", chatUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d", artifactUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d?artifactId=debate_args_latvia", hidden: false },
      { name: "India: Russian Oil", description: "Oil purchase arguments", chatUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d", artifactUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d?artifactId=debate_args_india", hidden: false },
      { name: "Vietnam: Heritage", description: "Heritage arguments", chatUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d", artifactUrl: "https://claude.ai/chat/9257a4d8-144f-4d1f-aa01-e871fcf64b4d?artifactId=debate_args_vietnam", hidden: false }
    ]
  },
  {
    category: "Spreadsheet Processors",
    icon: "FileSpreadsheet",
    color: "bg-green-500",
    items: [
      { name: "Project Feedback Extractor", description: "Multi-column extraction", chatUrl: "https://claude.ai/chat/acec342a-ed22-4942-a676-0888822296d3", artifactUrl: "https://claude.ai/chat/acec342a-ed22-4942-a676-0888822296d3?artifactId=column-feedback-extractor", hidden: false },
      { name: "Comment Summarizer", description: "Summarize comments", chatUrl: "https://claude.ai/chat/72396c15-0e0d-4a86-a3e2-96a8a6d387d4", artifactUrl: "https://claude.ai/chat/72396c15-0e0d-4a86-a3e2-96a8a6d387d4?artifactId=comment-summarizer-v1", hidden: false },
      { name: "CSV Reader", description: "Python CSV tool", chatUrl: "https://claude.ai/chat/ac801449-ee84-43bc-b7a1-c180dbeb0ede", artifactUrl: "https://claude.ai/chat/ac801449-ee84-43bc-b7a1-c180dbeb0ede?artifactId=csv_file_reader_util", hidden: false },
      { name: "Team Photo Organizer", description: "Photo organizer", chatUrl: "https://claude.ai/chat/61077f57-d12a-415e-adbd-38a427fef21a", artifactUrl: "https://claude.ai/chat/61077f57-d12a-415e-adbd-38a427fef21a?artifactId=team-photo-organizer", hidden: false }
    ]
  },
  {
    category: "Other Tools",
    icon: "Users",
    color: "bg-orange-500",
    items: [
      { name: "Chat Export Guide", description: "JSON export", chatUrl: "https://claude.ai/chat/46fbf0c4-8c39-47b7-bed3-fedb80d2b933", artifactUrl: "https://claude.ai/chat/46fbf0c4-8c39-47b7-bed3-fedb80d2b933?artifactId=compass_artifact_wf-2109b1b8-28cf-43d9-b005-88c15beb925a_text/markdown", hidden: false },
      { name: "Master Index v2", description: "Tool indexing", chatUrl: "https://claude.ai/chat/9ed30f41-9d02-4424-b2c4-07f24327855d", artifactUrl: "https://claude.ai/chat/9ed30f41-9d02-4424-b2c4-07f24327855d?artifactId=enhanced_master_index_v2", hidden: false },
      { name: "Assignment Specs", description: "STRT/INTB assignments", chatUrl: "https://claude.ai/chat/8cf7011b-ccc5-42b7-bc44-57b914a9a5b7", artifactUrl: "https://claude.ai/chat/8cf7011b-ccc5-42b7-bc44-57b914a9a5b7?artifactId=ai-integrated-assignments", hidden: false },
      { name: "NEU AI Standards", description: "Teaching standards", chatUrl: "https://claude.ai/chat/425763a9-566e-41fc-a755-abdcc33c7197", artifactUrl: "https://claude.ai/chat/425763a9-566e-41fc-a755-abdcc33c7197?artifactId=teaching-standards", hidden: false },
      { name: "NEU Policy 125", description: "AI policy", chatUrl: "https://claude.ai/chat/425763a9-566e-41fc-a755-abdcc33c7197", artifactUrl: "https://claude.ai/chat/425763a9-566e-41fc-a755-abdcc33c7197?artifactId=policy-125", hidden: false },
      { name: "AI Showcase", description: "Portfolio", chatUrl: "https://claude.ai/chat/93e8a273-b9a5-4643-9cfa-ac82d89cd98f", artifactUrl: "https://claude.ai/chat/93e8a273-b9a5-4643-9cfa-ac82d89cd98f?artifactId=duane_ai_showcase", hidden: false },
      { name: "Extensions Browser", description: "Browse extensions", chatUrl: "https://claude.ai/chat/bb8765ae-e749-483a-8e33-4bc647adbfb8", artifactUrl: "https://claude.ai/chat/bb8765ae-e749-483a-8e33-4bc647adbfb8?artifactId=claude-extensions-browser", hidden: false },
      { name: "Master Tool Index", description: "Tool index", chatUrl: "https://claude.ai/chat/f9305847-afff-4d0d-8018-6ba79c072f85", artifactUrl: "https://claude.ai/chat/f9305847-afff-4d0d-8018-6ba79c072f85?artifactId=duane_tool_master_index", hidden: false },
      { name: "Quiz Builder", description: "Custom quizzes", chatUrl: "https://claude.ai/chat/261f5736-4737-4b1d-86a1-4348ed16e41c", artifactUrl: "https://claude.ai/chat/261f5736-4737-4b1d-86a1-4348ed16e41c?artifactId=quiz-builder-tool", hidden: false },
      { name: "Themes Analysis", description: "Pattern analysis", chatUrl: "https://claude.ai/chat/79a37be1-320f-4ebb-8f8c-361ae7d3c744", artifactUrl: "https://claude.ai/chat/79a37be1-320f-4ebb-8f8c-361ae7d3c744?artifactId=themes-analysis-enhanced", hidden: false },
      { name: "Summary Generator", description: "Research summaries", chatUrl: "https://claude.ai/chat/d53854bf-54d7-4bc4-8cba-a0510d8b7ee7", artifactUrl: "https://claude.ai/chat/d53854bf-54d7-4bc4-8cba-a0510d8b7ee7?artifactId=research_summary_generator", hidden: false },
      { name: "LinkedIn Cuisine", description: "Social media post", chatUrl: "https://claude.ai/chat/416a672a-c056-4260-a1f3-e257ebc23d03", artifactUrl: "https://claude.ai/chat/416a672a-c056-4260-a1f3-e257ebc23d03?artifactId=linkedin_cuisine_post", hidden: false },
      { name: "Lithuania Quiz", description: "Culture quiz", chatUrl: "https://claude.ai/chat/261f5736-4737-4b1d-86a1-4348ed16e41c", artifactUrl: "https://claude.ai/chat/261f5736-4737-4b1d-86a1-4348ed16e41c?artifactId=lithuania-culture-quiz", hidden: false },
      { name: "Germany Quiz", description: "Culture quiz", chatUrl: "https://claude.ai/chat/261f5736-4737-4b1d-86a1-4348ed16e41c", artifactUrl: "https://claude.ai/chat/261f5736-4737-4b1d-86a1-4348ed16e41c?artifactId=germany-culture-quiz", hidden: false },
      { name: "Vietnam Quiz", description: "Culture quiz", chatUrl: "https://claude.ai/chat/261f5736-4737-4b1d-86a1-4348ed16e41c", artifactUrl: "https://claude.ai/chat/261f5736-4737-4b1d-86a1-4348ed16e41c?artifactId=vietnam-culture-quiz", hidden: false },
      { name: "Vietnam Flight", description: "Flight dashboard", chatUrl: "https://claude.ai/chat/ac801449-ee84-43bc-b7a1-c180dbeb0ede", artifactUrl: "https://claude.ai/chat/ac801449-ee84-43bc-b7a1-c180dbeb0ede?artifactId=vietnam_trip_dashboard", hidden: false },
      { name: "Artifact Hub", description: "Artifact manager", chatUrl: "https://claude.ai/chat/ac801449-ee84-43bc-b7a1-c180dbeb0ede", artifactUrl: "https://claude.ai/chat/ac801449-ee84-43bc-b7a1-c180dbeb0ede?artifactId=artifact_dashboard", hidden: false },
      { name: "Storage Test", description: "Test storage", chatUrl: "https://claude.ai/chat/a6a7f825-5f07-4402-a454-900201a3c7f8", artifactUrl: "https://claude.ai/chat/a6a7f825-5f07-4402-a454-900201a3c7f8?artifactId=storage-test-dashboard", hidden: false },
      { name: "Workflow Guide", description: "System guide", chatUrl: "https://claude.ai/chat/b2dc3edb-8063-401b-8c9d-9301d3fd0a6f", artifactUrl: "https://claude.ai/chat/b2dc3edb-8063-401b-8c9d-9301d3fd0a6f?artifactId=claude_workflow_report", hidden: false },
      { name: "Cambodia Case", description: "Market entry", chatUrl: "https://claude.ai/chat/1b1df7dc-bcc6-4367-9faa-070eb6c18c0b", artifactUrl: "https://claude.ai/chat/1b1df7dc-bcc6-4367-9faa-070eb6c18c0b?artifactId=cambodia_case_updated", hidden: false }
    ]
  }
];

export default function Dashboard() {
  const [tools, setTools] = useState(defaultTools);
  const [editingTool, setEditingTool] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [draggedTool, setDraggedTool] = useState(null);
  const [dropTarget, setDropTarget] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [confirmDelete, setConfirmDelete] = useState(null); // { type: 'tool'|'category', ci, ti?, name }

  useEffect(() => { loadData(); }, []);
  useEffect(() => {
    const init = {};
    tools.forEach(c => { if (c && c.category) init[c.category] = false; });
    setExpanded(init);
  }, [tools.length]);

  const loadData = async () => {
    try {
      const r = await window.storage.get('tools-v91', true);
      if (r && r.value) {
        const d = JSON.parse(r.value);
        if (Array.isArray(d)) setTools(d);
      }
    } catch (e) {}
    setTimeout(() => setLoading(false), 300);
  };

  const save = async (newTools) => {
    setSaving(true);
    try {
      await window.storage.set('tools-v91', JSON.stringify(newTools), true);
      setTools(newTools);
      toast('Saved', 'success');
    } catch (e) {
      toast('Error', 'error');
    }
    setTimeout(() => setSaving(false), 300);
  };

  const toast = (msg, type = 'info') => {
    const id = Date.now();
    setToasts(p => [...p, { id, message: msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3000);
  };

  const toggle = (cat) => {
    if (!cat) return;
    setExpanded(p => ({ ...p, [cat]: !p[cat] }));
  };

  const expandAll = () => {
    const all = {};
    tools.forEach(c => { if (c && c.category) all[c.category] = true; });
    setExpanded(all);
  };

  const collapseAll = () => {
    const all = {};
    tools.forEach(c => { if (c && c.category) all[c.category] = false; });
    setExpanded(all);
  };

  const toggleHide = (ci, ti) => {
    const t = [...tools];
    if (t[ci] && t[ci].items && t[ci].items[ti]) {
      t[ci].items[ti].hidden = !t[ci].items[ti].hidden;
      save(t);
    }
  };

  const saveTool = (d) => {
    const t = [...tools];
    if (d.isNew) {
      if (t[d.categoryIndex] && t[d.categoryIndex].items) {
        t[d.categoryIndex].items.push({
          name: d.name || "",
          description: d.description || "",
          chatUrl: d.chatUrl || "",
          artifactUrl: d.artifactUrl || "",
          hidden: false
        });
        toast('Added', 'success');
      }
    } else {
      if (t[d.categoryIndex] && t[d.categoryIndex].items && t[d.categoryIndex].items[d.toolIndex]) {
        t[d.categoryIndex].items[d.toolIndex] = {
          name: d.name || "",
          description: d.description || "",
          chatUrl: d.chatUrl || "",
          artifactUrl: d.artifactUrl || "",
          hidden: d.hidden || false
        };
        toast('Updated', 'success');
      }
    }
    save(t);
    setEditingTool(null);
  };

  const del = (ci, ti) => {
    const tool = tools[ci] && tools[ci].items && tools[ci].items[ti];
    if (!tool) return;
    setConfirmDelete({ type: 'tool', ci, ti, name: tool.name });
  };

  const confirmDeleteAction = () => {
    if (!confirmDelete) return;
    
    if (confirmDelete.type === 'tool') {
      const t = [...tools];
      if (t[confirmDelete.ci] && t[confirmDelete.ci].items) {
        t[confirmDelete.ci].items = t[confirmDelete.ci].items.filter((_, i) => i !== confirmDelete.ti);
        save(t);
        toast('Deleted', 'success');
      }
    } else if (confirmDelete.type === 'category') {
      const t = tools.filter((_, i) => i !== confirmDelete.ci);
      setTools(t);
      save(t);
      setEditingCategory(null);
      toast('Category deleted', 'success');
    }
    setConfirmDelete(null);
  };

  const addCategory = () => {
    setEditingCategory({
      category: "New Category",
      icon: "Briefcase",
      color: "bg-gray-500",
      items: [],
      isNew: true,
      index: tools.length
    });
  };

  const saveCategory = (catData) => {
    const t = [...tools];
    if (catData.isNew) {
      const newCat = {
        category: catData.category || "New Category",
        icon: catData.icon || "Briefcase",
        color: catData.color || "bg-gray-500",
        items: []
      };
      t.push(newCat);
      setTools(t);
      
      setExpanded(prev => ({ ...prev, [newCat.category]: true }));
      
      toast('Category added', 'success');
      save(t);
    } else {
      if (t[catData.index]) {
        const oldName = t[catData.index].category;
        t[catData.index] = {
          ...t[catData.index],
          category: catData.category,
          icon: catData.icon,
          color: catData.color
        };
        
        if (oldName !== catData.category) {
          const newExp = { ...expanded };
          newExp[catData.category] = newExp[oldName];
          delete newExp[oldName];
          setExpanded(newExp);
        }
        
        toast('Category updated', 'success');
        save(t);
      }
    }
    setEditingCategory(null);
  };

  const deleteCategory = (categoryIndex) => {
    if (categoryIndex === undefined || categoryIndex === null) {
      toast('Error: Invalid category', 'error');
      return;
    }
    
    const category = tools[categoryIndex];
    if (!category) {
      toast('Error: Category not found', 'error');
      return;
    }
    
    const toolCount = category.items?.length || 0;
    setConfirmDelete({ 
      type: 'category', 
      ci: categoryIndex, 
      name: category.category,
      toolCount 
    });
  };

  const handleDragStart = (ci, ti, tool) => {
    setDraggedTool({ categoryIndex: ci, toolIndex: ti, tool });
  };

  const handleDragOver = (e, ci) => {
    e.preventDefault();
    setDropTarget(ci);
  };

  const handleDragLeave = () => {
    setDropTarget(null);
  };

  const handleDrop = (targetCategoryIndex) => {
    if (!draggedTool) return;
    
    const t = [...tools];
    const sourceCat = t[draggedTool.categoryIndex];
    const targetCat = t[targetCategoryIndex];
    
    if (!sourceCat || !targetCat || !sourceCat.items || !targetCat.items) return;
    
    const tool = sourceCat.items[draggedTool.toolIndex];
    if (!tool) return;
    
    sourceCat.items = sourceCat.items.filter((_, i) => i !== draggedTool.toolIndex);
    targetCat.items.push(tool);
    
    save(t);
    setDraggedTool(null);
    setDropTarget(null);
    toast('Tool moved', 'success');
  };

  const getFiltered = () => {
    if (!Array.isArray(tools)) return [];
    let f = tools.filter(c => c && c.category && Array.isArray(c.items));

    if (filter === 'hidden') {
      f = f.map(c => ({
        ...c,
        items: (c.items || []).filter(t => t && t.hidden)
      })).filter(c => c.items.length > 0);
    } else if (filter !== 'all') {
      f = f.filter(c => c.category === filter);
      f = f.map(c => ({
        ...c,
        items: (c.items || []).filter(t => t && !t.hidden)
      })).filter(c => c.items.length > 0);
    } else {
      f = f.map(c => ({
        ...c,
        items: (c.items || []).filter(t => t && !t.hidden)
      })).filter(c => c.items.length > 0);
    }

    if (search && search.trim()) {
      const q = search.toLowerCase();
      f = f.map(c => ({
        ...c,
        items: (c.items || []).filter(t => {
          if (!t) return false;
          return (t.name || '').toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q);
        })
      })).filter(c => c.items.length > 0);
    }

    return f;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-xl p-8 animate-pulse">
          <div className="h-10 bg-gray-200 rounded w-2/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map(t => (
          <div key={t.id} className={`px-4 py-3 rounded-lg shadow-lg ${
            t.type === 'success' ? 'bg-green-500 text-white' :
            t.type === 'error' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
          }`}>{t.message}</div>
        ))}
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-2">Confirm Delete</h3>
            <p className="text-gray-600 mb-4">
              {confirmDelete.type === 'category' 
                ? `Delete "${confirmDelete.name}" and all ${confirmDelete.toolCount} tools inside?`
                : `Delete "${confirmDelete.name}"?`
              }
            </p>
            <div className="flex gap-2 justify-end">
              <button 
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
                Cancel
              </button>
              <button 
                onClick={confirmDeleteAction}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {saving && (
        <div className="fixed bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin text-blue-500" />
          <span className="text-sm">Saving...</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Teaching Tools Dashboard <span className="text-sm font-normal text-gray-500">Version 101</span>
          </h1>
          <p className="text-lg font-semibold text-gray-700 mb-1">Professor Duane J. Lefevre</p>
          <p className="text-gray-600">Northeastern University</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex flex-wrap gap-4">
            <input type="text" placeholder="Search..." value={search}
              onChange={(e) => setSearch(e.target.value || '')}
              className="flex-1 min-w-[200px] px-4 py-2 border rounded-lg" />
            <select value={filter} onChange={(e) => setFilter(e.target.value || 'all')}
              className="px-4 py-2 border rounded-lg">
              <option value="all">All</option>
              <option value="hidden">Hidden Only</option>
              {tools.filter(c => c && c.category).map(c => (
                <option key={c.category} value={c.category}>{c.category}</option>
              ))}
            </select>
            {(search || filter !== 'all') && (
              <button onClick={() => { setSearch(''); setFilter('all'); }}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">Clear</button>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 mb-4">
          <button onClick={expandAll}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
            Expand All
          </button>
          <button onClick={collapseAll}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm">
            Collapse All
          </button>
        </div>

        <div className="grid gap-6">
          {editingCategory && editingCategory.isNew && (
            <CategoryEditor category={editingCategory} save={saveCategory} cancel={() => setEditingCategory(null)} deleteFunc={deleteCategory} />
          )}
          
          {tools.map((cat, ci) => {
            if (!cat || !cat.category) return null;
            const Icon = { Briefcase, FileSpreadsheet, MessageSquare, Users }[cat.icon] || Briefcase;
            const exp = expanded[cat.category];
            
            const isEditingCat = editingCategory && !editingCategory.isNew && editingCategory.index === ci;

            if (isEditingCat) {
              return <CategoryEditor key={ci} category={editingCategory} save={saveCategory} cancel={() => setEditingCategory(null)} deleteFunc={deleteCategory} />;
            }

            return (
              <div key={ci} className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all ${
                dropTarget === ci ? 'ring-4 ring-blue-400' : ''
              }`}
                onDragOver={(e) => handleDragOver(e, ci)}
                onDragLeave={handleDragLeave}
                onDrop={() => handleDrop(ci)}>
                <div className={`${cat.color || 'bg-gray-500'} text-white p-4 flex justify-between cursor-pointer`}
                  onClick={() => toggle(cat.category)}>
                  <div className="flex items-center gap-3">
                    <Icon className="w-6 h-6" />
                    <h2 className="text-xl font-bold">{cat.category}</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={(e) => { e.stopPropagation(); setEditingCategory({ ...cat, index: ci, isNew: false }); }}
                      style={{ width: '24px', height: '24px' }}
                      className="bg-white/20 hover:bg-white/30 rounded flex items-center justify-center">
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <span className="text-2xl">{exp ? '▼' : '▶'}</span>
                  </div>
                </div>

                {exp && (
                  <div className="p-6 space-y-4">
                    {(cat.items || []).filter(tool => {
                      if (!tool) return false;
                      if (filter === 'hidden' && !tool.hidden) return false;
                      if (filter !== 'all' && filter !== 'hidden' && !tool.hidden) return true;
                      if (filter === 'all' && tool.hidden) return false;
                      if (search && search.trim()) {
                        const q = search.toLowerCase();
                        return (tool.name || '').toLowerCase().includes(q) || (tool.description || '').toLowerCase().includes(q);
                      }
                      return true;
                    }).map((tool, ti) => {
                      if (!tool) return null;
                      const editing = editingTool && editingTool.categoryIndex === ci && editingTool.toolIndex === ti;
                      if (editing) return <Editor key={ti} tool={editingTool} save={saveTool} cancel={() => setEditingTool(null)} />;

                      return (
                        <div key={ti} 
                          draggable
                          onDragStart={() => handleDragStart(ci, ti, tool)}
                          className={`p-4 border-2 rounded-lg cursor-move transition-opacity ${
                            draggedTool && draggedTool.categoryIndex === ci && draggedTool.toolIndex === ti
                              ? 'opacity-50 border-blue-500'
                              : tool.hidden ? 'border-gray-300 bg-gray-100' : 'border-gray-200'
                          }`}>
                          <div className="flex justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className={`font-semibold ${tool.hidden ? 'text-gray-500' : 'text-gray-800'}`}>
                                  {tool.name || 'Untitled'}
                                </h3>
                                {tool.hidden && <span className="px-2 py-0.5 text-xs bg-gray-200 text-gray-600 rounded-full">Hidden</span>}
                              </div>
                              <p className="text-sm text-gray-600 mb-3">{tool.description || ''}</p>
                              <div className="flex gap-2">
                                {tool.chatUrl && (
                                  <a href={tool.chatUrl} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm hover:bg-green-200">
                                    Chat <ExternalLink className="w-3 h-3" />
                                  </a>
                                )}
                                {tool.artifactUrl && (
                                  <a href={tool.artifactUrl} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-sm hover:bg-yellow-200">
                                    Artifact <ExternalLink className="w-3 h-3" />
                                  </a>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <button onClick={() => toggleHide(ci, ti)}
                                style={{ width: '24px', height: '24px' }}
                                className={`rounded flex items-center justify-center ${tool.hidden ? 'bg-green-500' : 'bg-gray-400'} text-white hover:opacity-80 text-xs`}>
                                {tool.hidden ? '👁️' : '🙈'}
                              </button>
                              <button onClick={() => setEditingTool({ ...tool, categoryIndex: ci, toolIndex: ti })}
                                style={{ width: '24px', height: '24px' }}
                                className="bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center justify-center">
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button onClick={() => del(ci, ti)}
                                style={{ width: '24px', height: '24px' }}
                                className="bg-red-500 text-white rounded hover:bg-red-600 flex items-center justify-center">
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    
                    {editingTool && editingTool.isNew && editingTool.categoryIndex === ci && (
                      <Editor tool={editingTool} save={saveTool} cancel={() => setEditingTool(null)} />
                    )}
                    
                    {!(editingTool && editingTool.isNew && editingTool.categoryIndex === ci) && (
                      <button onClick={() => setEditingTool({
                          categoryIndex: ci, toolIndex: (cat.items || []).length,
                          name: "", description: "", chatUrl: "", artifactUrl: "", hidden: false, isNew: true
                        })}
                        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 flex items-center justify-center gap-2">
                        <Plus className="w-5 h-5" /> Add Tool
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          
          {!editingCategory && (
            <button onClick={addCategory}
              className="bg-white rounded-lg shadow-lg p-8 border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 flex items-center justify-center gap-3">
              <Plus className="w-6 h-6" />
              <span className="font-semibold">Add New Category</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Editor({ tool, save, cancel }) {
  const [f, setF] = useState(tool || {});
  return (
    <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-400">
      <h4 className="font-semibold mb-3">{tool && tool.isNew ? 'New Tool' : 'Edit Tool'}</h4>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input type="text" placeholder="Tool name" value={f.name || ''}
            onChange={(e) => setF({ ...f, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea placeholder="Brief description" value={f.description || ''}
            onChange={(e) => setF({ ...f, description: e.target.value })}
            rows={2} className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Chat URL</label>
          <input type="text" placeholder="https://claude.ai/chat/..." value={f.chatUrl || ''}
            onChange={(e) => setF({ ...f, chatUrl: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Artifact URL</label>
          <input type="text" placeholder="https://claude.ai/chat/...?artifactId=..." value={f.artifactUrl || ''}
            onChange={(e) => setF({ ...f, artifactUrl: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg" />
        </div>
        <div className="flex gap-2">
          <button onClick={() => save(f)}
            className="flex items-center gap-1 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            <Save className="w-3 h-3" /> Save
          </button>
          <button onClick={cancel}
            className="flex items-center gap-1 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
            <X className="w-3 h-3" /> Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function CategoryEditor({ category, save, cancel, deleteFunc }) {
  const [f, setF] = useState(category || {});
  const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500', 'bg-red-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500'];
  const icons = ['Briefcase', 'MessageSquare', 'FileSpreadsheet', 'Users'];

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-gray-100 p-6">
        <h3 className="text-lg font-semibold mb-4">{category && category.isNew ? 'New Category' : 'Edit Category'}</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Category Name</label>
            <input type="text" value={f.category || ''}
              onChange={(e) => setF({ ...f, category: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Icon</label>
            <div className="grid grid-cols-4 gap-2">
              {icons.map(icon => (
                <button key={icon} type="button"
                  onClick={() => setF({ ...f, icon })}
                  className={`p-3 border rounded-lg ${f.icon === icon ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Color</label>
            <div className="grid grid-cols-8 gap-2">
              {colors.map(color => (
                <button key={color} type="button"
                  onClick={() => setF({ ...f, color })}
                  className={`h-10 rounded-lg ${color} ${f.color === color ? 'ring-2 ring-offset-2 ring-gray-800' : ''}`} />
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => save(f)}
              className="flex items-center gap-1 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
              <Save className="w-3 h-3" /> Save
            </button>
            <button type="button" onClick={cancel}
              className="flex items-center gap-1 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
              <X className="w-3 h-3" /> Cancel
            </button>
            {!category.isNew && f.index !== undefined && (
              <button 
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  deleteFunc(f.index);
                }}
                className="flex items-center gap-1 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 ml-auto">
                <Trash2 className="w-3 h-3" /> Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
