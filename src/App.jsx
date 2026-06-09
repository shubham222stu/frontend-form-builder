import React, { useState, useEffect, useRef } from 'react'
import {
  Type,
  AlignLeft,
  Hash,
  Mail,
  Phone,
  ChevronDown,
  CircleDot,
  CheckSquare,
  Calendar,
  Upload,
  Heading1,
  FileText,
  CornerDownLeft,
  FileMinus,
  EyeOff,
  Map,
  MapPin,
  Layers,
  Trash2,
  Copy,
  Move,
  Settings as SettingsIcon,
  Edit3,
  Eye,
  FileJson,
  X,
  Plus,
  AlertCircle,
  RefreshCw,
  Undo2,
  Redo2,
  Check,
  Globe
} from 'lucide-react'

// Define the available field templates
const PALETTE_FIELDS = [
  {
    type: 'text',
    name: 'Text Input',
    category: 'Inputs',
    icon: Type,
    defaultLabel: 'Single-line Text Field',
    defaultPlaceholder: 'Enter text...',
    hasPlaceholder: true,
    hasMinMax: true,
    hasDefault: true,
    defaultConfig: { minChars: 0, maxChars: 200, defaultValue: '', cssClass: 'w-full' }
  },
  {
    type: 'textarea',
    name: 'Text Area',
    category: 'Inputs',
    icon: AlignLeft,
    defaultLabel: 'Multi-line Text Field',
    defaultPlaceholder: 'Enter long text...',
    hasPlaceholder: true,
    hasMinMax: true,
    hasDefault: false,
    defaultConfig: { minChars: 0, maxChars: 1000, cssClass: 'w-full' }
  },
  {
    type: 'number',
    name: 'Number Input',
    category: 'Inputs',
    icon: Hash,
    defaultLabel: 'Number Field',
    defaultPlaceholder: 'Enter numbers...',
    hasPlaceholder: true,
    hasMinMax: false,
    hasDefault: true,
    defaultConfig: { defaultValue: '', cssClass: 'w-full' }
  },
  {
    type: 'email',
    name: 'Email Input',
    category: 'Inputs',
    icon: Mail,
    defaultLabel: 'Email Address',
    defaultPlaceholder: 'enter@email.com',
    hasPlaceholder: true,
    hasMinMax: false,
    hasDefault: true,
    defaultConfig: { defaultValue: '', cssClass: 'w-full' }
  },
  {
    type: 'phone',
    name: 'Phone Input',
    category: 'Inputs',
    icon: Phone,
    defaultLabel: 'Phone Number',
    defaultPlaceholder: '+1 (555) 000-0000',
    hasPlaceholder: true,
    hasMinMax: false,
    hasDefault: false,
    defaultConfig: { cssClass: 'w-full' }
  },
  {
    type: 'date',
    name: 'Date Picker',
    category: 'Inputs',
    icon: Calendar,
    defaultLabel: 'Select Date',
    hasPlaceholder: false,
    hasMinMax: false,
    hasDefault: false,
    defaultConfig: { cssClass: 'w-full' }
  },
  {
    type: 'file',
    name: 'File Upload',
    category: 'Inputs',
    icon: Upload,
    defaultLabel: 'Upload File',
    hasPlaceholder: false,
    hasMinMax: false,
    hasDefault: false,
    defaultConfig: { cssClass: 'w-full' }
  },
  {
    type: 'dropdown',
    name: 'Dropdown',
    category: 'Choices',
    icon: ChevronDown,
    defaultLabel: 'Select Option',
    hasOptions: true,
    defaultConfig: { options: ['Option 1', 'Option 2', 'Option 3'], cssClass: 'w-full' }
  },
  {
    type: 'radio',
    name: 'Radio Buttons',
    category: 'Choices',
    icon: CircleDot,
    defaultLabel: 'Choose One',
    hasOptions: true,
    defaultConfig: { options: ['Option A', 'Option B'], cssClass: 'w-full' }
  },
  {
    type: 'checkbox',
    name: 'Checkboxes',
    category: 'Choices',
    icon: CheckSquare,
    defaultLabel: 'Choose Options',
    hasOptions: true,
    defaultConfig: { options: ['Option 1', 'Option 2'], cssClass: 'w-full' }
  },
  {
    type: 'state',
    name: 'State Selector',
    category: 'Location',
    icon: Map,
    defaultLabel: 'Select State',
    defaultConfig: { cssClass: 'w-full' }
  },
  {
    type: 'city',
    name: 'City Selector',
    category: 'Location',
    icon: MapPin,
    defaultLabel: 'Select City',
    defaultConfig: { cssClass: 'w-full' }
  },
  {
    type: 'state_city',
    name: 'State & City',
    category: 'Location',
    icon: Layers,
    defaultLabel: 'State & City Combined',
    defaultConfig: { cssClass: 'w-full' }
  },
  {
    type: 'title',
    name: 'Title Field',
    category: 'Layout',
    icon: Heading1,
    defaultLabel: 'Section Title',
    defaultConfig: { cssClass: 'w-full text-2xl font-bold border-b pb-2' }
  },
  {
    type: 'description',
    name: 'Description Field',
    category: 'Layout',
    icon: FileText,
    defaultLabel: 'Provide instructions or details here.',
    defaultConfig: { cssClass: 'w-full text-sm text-slate-400' }
  },
  {
    type: 'newline',
    name: 'New Line',
    category: 'Layout',
    icon: CornerDownLeft,
    defaultLabel: 'Line Break',
    defaultConfig: { cssClass: 'w-full h-4' }
  },
  {
    type: 'pagebreak',
    name: 'Page Break',
    category: 'Layout',
    icon: FileMinus,
    defaultLabel: '--- Page Break ---',
    defaultConfig: { cssClass: 'w-full border-t-2 border-dashed border-slate-700 py-4 text-center text-xs text-slate-500' }
  },
  {
    type: 'hidden',
    name: 'Hidden Field',
    category: 'Layout',
    icon: EyeOff,
    defaultLabel: 'Hidden ID',
    hasDefault: true,
    defaultConfig: { defaultValue: 'unique_identifier_123', cssClass: 'hidden' }
  }
]

function App() {
  // Main State
  const [formTitle, setFormTitle] = useState('My Custom Form')
  const [formSubmitUrl, setFormSubmitUrl] = useState('/submit-endpoint')
  const [placedFields, setPlacedFields] = useState([])
  const [selectedFieldId, setSelectedFieldId] = useState(null)
  
  // Navigation & UI state
  const [activeTab, setActiveTab] = useState('editor') // 'editor' | 'settings'
  const [activeRightTab, setActiveRightTab] = useState('add') // 'add' | 'options'
  const [isDragOver, setIsDragOver] = useState(false)
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [draggedItemIndex, setDraggedItemIndex] = useState(null)
  
  // Modal & Toast alerts
  const [jsonSchemaModal, setJsonSchemaModal] = useState(null) // holds serialized JSON string when open
  const [toastMessage, setToastMessage] = useState(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)
  
  // Undo / Redo history
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const isUpdatingHistory = useRef(false)

  // Initialize and load from local storage
  useEffect(() => {
    const savedData = localStorage.getItem('form_builder_state')
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        setFormTitle(parsed.formTitle || 'My Custom Form')
        setFormSubmitUrl(parsed.formSubmitUrl || '/submit-endpoint')
        setPlacedFields(parsed.placedFields || [])
        
        // Setup initial history
        const initialSnapshot = {
          formTitle: parsed.formTitle || 'My Custom Form',
          formSubmitUrl: parsed.formSubmitUrl || '/submit-endpoint',
          placedFields: parsed.placedFields || []
        }
        setHistory([initialSnapshot])
        setHistoryIndex(0)
      } catch (e) {
        console.error('Failed to parse localStorage state:', e)
      }
    } else {
      // Default initial state
      const initialSnapshot = {
        formTitle: 'My Custom Form',
        formSubmitUrl: '/submit-endpoint',
        placedFields: []
      }
      setHistory([initialSnapshot])
      setHistoryIndex(0)
    }
  }, [])

  // Save changes to local storage & trigger history snapshot
  const saveState = (newFields, newTitle = formTitle, newUrl = formSubmitUrl, isHistoryAction = false) => {
    localStorage.setItem('form_builder_state', JSON.stringify({
      formTitle: newTitle,
      formSubmitUrl: newUrl,
      placedFields: newFields
    }))

    if (!isHistoryAction) {
      const snapshot = {
        formTitle: newTitle,
        formSubmitUrl: newUrl,
        placedFields: JSON.parse(JSON.stringify(newFields)) // deep copy
      }
      const updatedHistory = history.slice(0, historyIndex + 1)
      setHistory([...updatedHistory, snapshot])
      setHistoryIndex(updatedHistory.length)
    }
  }

  // Toast Notification utility
  const showToast = (message) => {
    setToastMessage(message)
    setTimeout(() => {
      setToastMessage(null)
    }, 3000)
  }

  // Undo Action
  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1
      const prevState = history[prevIndex]
      setHistoryIndex(prevIndex)
      
      isUpdatingHistory.current = true
      setFormTitle(prevState.formTitle)
      setFormSubmitUrl(prevState.formSubmitUrl)
      setPlacedFields(prevState.placedFields)
      saveState(prevState.placedFields, prevState.formTitle, prevState.formSubmitUrl, true)
      isUpdatingHistory.current = false
      showToast('Undo performed')
    }
  }

  // Redo Action
  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1
      const nextState = history[nextIndex]
      setHistoryIndex(nextIndex)
      
      isUpdatingHistory.current = true
      setFormTitle(nextState.formTitle)
      setFormSubmitUrl(nextState.formSubmitUrl)
      setPlacedFields(nextState.placedFields)
      saveState(nextState.placedFields, nextState.formTitle, nextState.formSubmitUrl, true)
      isUpdatingHistory.current = false
      showToast('Redo performed')
    }
  }

  // Monitor keyboard shortcuts for undo/redo
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault()
        handleUndo()
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault()
        handleRedo()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [historyIndex, history])

  // Get field properties based on type
  const getFieldTemplate = (type) => {
    return PALETTE_FIELDS.find(f => f.type === type)
  }

  // Add field to canvas
  const addField = (type, insertAtIndex = null) => {
    const template = getFieldTemplate(type)
    if (!template) return

    const newField = {
      id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      type: template.type,
      label: template.defaultLabel,
      placeholder: template.defaultPlaceholder || '',
      required: false,
      options: template.hasOptions ? [...template.defaultConfig.options] : undefined,
      minChars: template.hasMinMax ? template.defaultConfig.minChars : undefined,
      maxChars: template.hasMinMax ? template.defaultConfig.maxChars : undefined,
      defaultValue: template.hasDefault ? template.defaultConfig.defaultValue : undefined,
      cssClass: template.defaultConfig.cssClass || ''
    }

    let updatedFields = [...placedFields]
    if (insertAtIndex !== null) {
      updatedFields.splice(insertAtIndex, 0, newField)
    } else {
      updatedFields.push(newField)
    }

    setPlacedFields(updatedFields)
    setSelectedFieldId(newField.id)
    setActiveRightTab('options')
    saveState(updatedFields)
    showToast(`Added ${template.name}`)
  }

  // Duplicate a placed field
  const duplicateField = (fieldId, index) => {
    const fieldToCopy = placedFields.find(f => f.id === fieldId)
    if (!fieldToCopy) return

    const duplicated = {
      ...JSON.parse(JSON.stringify(fieldToCopy)), // deep copy
      id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      label: `${fieldToCopy.label} (Copy)`
    }

    const updatedFields = [...placedFields]
    updatedFields.splice(index + 1, 0, duplicated)

    setPlacedFields(updatedFields)
    setSelectedFieldId(duplicated.id)
    setActiveRightTab('options')
    saveState(updatedFields)
    showToast('Field duplicated')
  }

  // Delete a placed field
  const deleteField = (fieldId) => {
    const fieldToDelete = placedFields.find(f => f.id === fieldId)
    const updatedFields = placedFields.filter(f => f.id !== fieldId)
    
    setPlacedFields(updatedFields)
    if (selectedFieldId === fieldId) {
      setSelectedFieldId(null)
      setActiveRightTab('add')
    }
    setDeleteConfirmId(null)
    saveState(updatedFields)
    showToast(fieldToDelete ? `Deleted ${fieldToDelete.label}` : 'Field deleted')
  }

  // Edit config parameter for a field
  const updateFieldConfig = (fieldId, key, value) => {
    const updatedFields = placedFields.map(f => {
      if (f.id === fieldId) {
        return { ...f, [key]: value }
      }
      return f
    })
    setPlacedFields(updatedFields)
    saveState(updatedFields)
  }

  // Reorder fields
  const moveField = (dragIndex, hoverIndex) => {
    const draggedField = placedFields[dragIndex]
    const updatedFields = [...placedFields]
    updatedFields.splice(dragIndex, 1)
    updatedFields.splice(hoverIndex, 0, draggedField)
    
    setPlacedFields(updatedFields)
    saveState(updatedFields)
  }

  // Serialize current state to JSON
  const getSerializedJSON = () => {
    const schema = {
      form_title: formTitle,
      submit_url: formSubmitUrl,
      fields: placedFields.map(f => ({
        id: f.id,
        type: f.type,
        label: f.label,
        placeholder: f.placeholder,
        required: f.required,
        options: f.options,
        validation: f.type === 'text' || f.type === 'textarea' ? {
          min_characters: f.minChars,
          max_characters: f.maxChars
        } : undefined,
        default_value: f.defaultValue,
        css_class: f.cssClass
      }))
    }
    return JSON.stringify(schema, null, 2)
  }

  // Handle "Next" serialization trigger
  const handleNext = () => {
    const json = getSerializedJSON()
    console.log('Form Schema JSON:\n', json)
    setJsonSchemaModal(json)
  }

  // Clear builder
  const handleCancel = () => {
    if (window.confirm('Are you sure you want to clear all fields and start over?')) {
      setPlacedFields([])
      setSelectedFieldId(null)
      setActiveRightTab('add')
      saveState([])
      showToast('Form cleared')
    }
  }

  // Drag handles for palette tiles
  const handlePaletteDragStart = (e, type) => {
    e.dataTransfer.setData('source', 'palette')
    e.dataTransfer.setData('fieldType', type)
  }

  // Drag handles for placed fields (canvas reordering)
  const handleCanvasDragStart = (e, index) => {
    e.dataTransfer.setData('source', 'canvas')
    e.dataTransfer.setData('dragIndex', index.toString())
    setDraggedItemIndex(index)
  }

  const handleCanvasDragEnd = () => {
    setDraggedItemIndex(null)
  }

  // Categories list for grouping tiles in palette
  const categories = ['Inputs', 'Choices', 'Location', 'Layout']

  // Live submit test values for Preview Mode
  const [previewValues, setPreviewValues] = useState({})
  const [formErrors, setFormErrors] = useState({})

  const handlePreviewSubmit = (e) => {
    e.preventDefault()
    
    // Perform validations
    const errors = {}
    placedFields.forEach(f => {
      const val = previewValues[f.id]
      
      // Required check
      if (f.required && (val === undefined || val === '' || (Array.isArray(val) && val.length === 0))) {
        errors[f.id] = `${f.label} is required`
        return
      }

      // Min / max character check
      if (val && (f.type === 'text' || f.type === 'textarea')) {
        if (f.minChars !== undefined && val.length < f.minChars) {
          errors[f.id] = `Must be at least ${f.minChars} characters`
        } else if (f.maxChars !== undefined && val.length > f.maxChars) {
          errors[f.id] = `Cannot exceed ${f.maxChars} characters`
        }
      }

      // Email validation check
      if (val && f.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(val)) {
          errors[f.id] = 'Invalid email address format'
        }
      }
    })

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      showToast('Please correct form validation errors')
    } else {
      setFormErrors({})
      alert(`Form submitted successfully to: ${formSubmitUrl}\n\nSubmitted Values:\n${JSON.stringify(previewValues, null, 2)}`)
    }
  }

  const handlePreviewInputChange = (fieldId, value) => {
    setPreviewValues({ ...previewValues, [fieldId]: value })
    // Clear validation error on change
    if (formErrors[fieldId]) {
      setFormErrors({ ...formErrors, [fieldId]: null })
    }
  }

  const handleCheckboxChange = (fieldId, option, checked) => {
    const current = previewValues[fieldId] || []
    let updated
    if (checked) {
      updated = [...current, option]
    } else {
      updated = current.filter(o => o !== option)
    }
    handlePreviewInputChange(fieldId, updated)
  }

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans relative pb-16 antialiased selection:bg-blue-600 selection:text-white">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none translate-x-1/2 translate-y-1/2"></div>

      {/* Header bar */}
      <header className="border-b border-slate-800 bg-[#0d1321]/70 backdrop-blur-md sticky top-0 z-40 px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Form Title & URL Input */}
        <div className="flex-1 max-w-xl">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-500 animate-pulse" />
            <div className="relative flex-1">
              <input
                type="text"
                value={formTitle}
                onChange={(e) => {
                  const val = e.target.value.substring(0, 200)
                  setFormTitle(val)
                  saveState(placedFields, val)
                }}
                maxLength={200}
                placeholder="Enter form title..."
                className="w-full bg-transparent text-xl font-bold font-display text-white border-b border-transparent hover:border-slate-700 focus:border-blue-500 focus:outline-none py-1 transition-colors pr-12"
              />
              <span className="absolute right-2 top-2 text-[10px] text-slate-500 font-mono">
                {formTitle.length}/200
              </span>
            </div>
          </div>
          {/* Submission URL Label */}
          <div className="mt-1 text-xs text-slate-400 flex items-center gap-1.5 pl-7">
            <span className="font-semibold text-blue-400">Endpoint URL:</span>
            <input
              type="text"
              value={formSubmitUrl}
              onChange={(e) => {
                setFormSubmitUrl(e.target.value)
                saveState(placedFields, formTitle, e.target.value)
              }}
              className="bg-transparent text-slate-400 hover:text-slate-300 focus:text-white border-b border-transparent hover:border-slate-700 focus:border-blue-500 focus:outline-none transition-colors w-80 text-xs px-1 font-mono"
            />
          </div>
        </div>

        {/* Tab & Editor Controls */}
        <div className="flex items-center gap-3 flex-wrap md:flex-nowrap">
          {/* Tab switching */}
          <div className="bg-[#121b2d] p-1 rounded-lg border border-slate-800 flex">
            <button
              onClick={() => {
                setActiveTab('editor')
                setIsPreviewMode(false)
              }}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'editor' && !isPreviewMode
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              Form Editor
            </button>
            <button
              onClick={() => {
                setActiveTab('settings')
                setIsPreviewMode(false)
              }}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'settings'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <SettingsIcon className="w-3.5 h-3.5" />
              Settings
            </button>
          </div>

          {/* Toggle Live Preview Mode */}
          {activeTab === 'editor' && (
            <button
              onClick={() => setIsPreviewMode(!isPreviewMode)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                isPreviewMode
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-900/30'
                  : 'bg-[#121b2d] border-slate-800 text-slate-300 hover:text-slate-100 hover:bg-[#18253e]'
              }`}
            >
              <Eye className="w-4 h-4" />
              {isPreviewMode ? 'Exit Preview' : 'Live Preview'}
            </button>
          )}

          {/* Undo / Redo controls */}
          <div className="flex items-center bg-[#121b2d] border border-slate-800 rounded-lg p-0.5">
            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              title="Undo (Ctrl+Z)"
              className="p-1.5 rounded text-slate-400 hover:text-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              title="Redo (Ctrl+Y)"
              className="p-1.5 rounded text-slate-400 hover:text-slate-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Area */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {activeTab === 'settings' ? (
          /* Settings Tab Content */
          <div className="col-span-12 glass rounded-2xl p-8 border border-slate-800 max-w-2xl mx-auto w-full shimmer-wrapper">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-blue-600/10 p-3 rounded-xl border border-blue-500/20 text-blue-400">
                <SettingsIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Form Builder Settings</h2>
                <p className="text-slate-400 text-sm mt-1">Configure global schema preferences, behaviors, and target configurations.</p>
              </div>
            </div>
            <div className="space-y-6 pt-4 border-t border-slate-800">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Form Submission Endpoint</label>
                <input
                  type="text"
                  value={formSubmitUrl}
                  onChange={(e) => {
                    setFormSubmitUrl(e.target.value)
                    saveState(placedFields, formTitle, e.target.value)
                  }}
                  className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-100 font-mono transition-colors"
                />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/30 border border-slate-800">
                <div>
                  <h3 className="text-sm font-semibold text-white">Enable Auto-save</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Persist form builder configuration automatically inside local storage.</p>
                </div>
                <div className="w-10 h-6 bg-blue-600 rounded-full flex items-center px-1 cursor-pointer">
                  <div className="bg-white w-4 h-4 rounded-full translate-x-4"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/30 border border-slate-800">
                <div>
                  <h3 className="text-sm font-semibold text-white">Strict Validation Checks</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Require all mandatory input fields to have proper configurations.</p>
                </div>
                <div className="w-10 h-6 bg-slate-800 rounded-full flex items-center px-1 cursor-pointer">
                  <div className="bg-slate-500 w-4 h-4 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        ) : isPreviewMode ? (
          /* Live Form Preview Canvas */
          <div className="col-span-12 max-w-3xl mx-auto w-full glass rounded-2xl p-8 border border-slate-800 shadow-2xl relative">
            <div className="absolute top-4 right-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-md">
              Preview Mode Active
            </div>
            
            <h1 className="text-3xl font-bold tracking-tight text-white mb-1 font-display">{formTitle}</h1>
            <p className="text-xs text-slate-400 font-mono mb-8 pb-4 border-b border-slate-800">
              Submit Target: {formSubmitUrl}
            </p>

            {placedFields.length === 0 ? (
              <div className="text-center py-16 text-slate-500">
                <AlertCircle className="w-10 h-10 mx-auto text-slate-600 mb-3" />
                <p className="text-sm">This form has no fields. Go back to Editor to add elements.</p>
              </div>
            ) : (
              <form onSubmit={handlePreviewSubmit} className="space-y-6">
                {placedFields.map((field) => {
                  const error = formErrors[field.id]
                  return (
                    <div key={field.id} className={`flex flex-col gap-1.5 ${field.cssClass || ''}`}>
                      {/* Label check (render labels unless linebreak or hidden or pagebreak) */}
                      {field.type !== 'newline' && field.type !== 'pagebreak' && field.type !== 'hidden' && (
                        <label className="text-sm font-medium text-slate-200 flex items-center gap-1">
                          {field.label}
                          {field.required && <span className="text-red-500 text-xs">*</span>}
                        </label>
                      )}

                      {/* Dynamic Input render */}
                      {field.type === 'text' && (
                        <input
                          type="text"
                          placeholder={field.placeholder}
                          value={previewValues[field.id] || ''}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-100 transition-all"
                        />
                      )}

                      {field.type === 'textarea' && (
                        <textarea
                          placeholder={field.placeholder}
                          value={previewValues[field.id] || ''}
                          rows={4}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-100 transition-all resize-y"
                        />
                      )}

                      {field.type === 'number' && (
                        <input
                          type="number"
                          placeholder={field.placeholder}
                          value={previewValues[field.id] || ''}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-100 transition-all"
                        />
                      )}

                      {field.type === 'email' && (
                        <input
                          type="email"
                          placeholder={field.placeholder}
                          value={previewValues[field.id] || ''}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-100 transition-all"
                        />
                      )}

                      {field.type === 'phone' && (
                        <input
                          type="tel"
                          placeholder={field.placeholder}
                          value={previewValues[field.id] || ''}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-100 transition-all"
                        />
                      )}

                      {field.type === 'date' && (
                        <input
                          type="date"
                          value={previewValues[field.id] || ''}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-100 transition-all"
                        />
                      )}

                      {field.type === 'file' && (
                        <input
                          type="file"
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.files[0] ? e.target.files[0].name : '')}
                          className="w-full text-slate-300 text-sm file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-600/10 file:text-blue-400 hover:file:bg-blue-600/20 file:cursor-pointer file:transition-colors bg-[#0d1321] border border-slate-800 rounded-lg p-1"
                        />
                      )}

                      {field.type === 'dropdown' && (
                        <select
                          value={previewValues[field.id] || ''}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-all"
                        >
                          <option value="">Select option...</option>
                          {field.options && field.options.map((opt, oIdx) => (
                            <option key={oIdx} value={opt}>{opt}</option>
                          ))}
                        </select>
                      )}

                      {field.type === 'radio' && (
                        <div className="flex flex-col gap-2 mt-1">
                          {field.options && field.options.map((opt, oIdx) => (
                            <label key={oIdx} className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                              <input
                                type="radio"
                                name={field.id}
                                value={opt}
                                checked={previewValues[field.id] === opt}
                                onChange={() => handlePreviewInputChange(field.id, opt)}
                                className="w-4 h-4 text-blue-600 bg-[#0d1321] border-slate-800 focus:ring-blue-500 focus:ring-offset-slate-900"
                              />
                              {opt}
                            </label>
                          ))}
                        </div>
                      )}

                      {field.type === 'checkbox' && (
                        <div className="flex flex-col gap-2 mt-1">
                          {field.options && field.options.map((opt, oIdx) => {
                            const isChecked = (previewValues[field.id] || []).includes(opt)
                            return (
                              <label key={oIdx} className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={(e) => handleCheckboxChange(field.id, opt, e.target.checked)}
                                  className="w-4 h-4 text-blue-600 rounded bg-[#0d1321] border-slate-800 focus:ring-blue-500 focus:ring-offset-slate-900"
                                />
                                {opt}
                              </label>
                            )
                          })}
                        </div>
                      )}

                      {field.type === 'state' && (
                        <select
                          value={previewValues[field.id] || ''}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-all"
                        >
                          <option value="">Select State...</option>
                          <option value="California">California</option>
                          <option value="New York">New York</option>
                          <option value="Texas">Texas</option>
                          <option value="Florida">Florida</option>
                        </select>
                      )}

                      {field.type === 'city' && (
                        <select
                          value={previewValues[field.id] || ''}
                          onChange={(e) => handlePreviewInputChange(field.id, e.target.value)}
                          className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-all"
                        >
                          <option value="">Select City...</option>
                          <option value="Los Angeles">Los Angeles</option>
                          <option value="New York City">New York City</option>
                          <option value="Houston">Houston</option>
                          <option value="Miami">Miami</option>
                        </select>
                      )}

                      {field.type === 'state_city' && (
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-slate-400 mb-1 block">State</label>
                            <select
                              value={(previewValues[field.id] || {}).state || ''}
                              onChange={(e) => {
                                const current = previewValues[field.id] || {}
                                handlePreviewInputChange(field.id, { ...current, state: e.target.value })
                              }}
                              className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2 text-sm text-slate-300 transition-all"
                            >
                              <option value="">Select State...</option>
                              <option value="California">California</option>
                              <option value="New York">New York</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-xs text-slate-400 mb-1 block">City</label>
                            <select
                              value={(previewValues[field.id] || {}).city || ''}
                              onChange={(e) => {
                                const current = previewValues[field.id] || {}
                                handlePreviewInputChange(field.id, { ...current, city: e.target.value })
                              }}
                              className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2 text-sm text-slate-300 transition-all"
                            >
                              <option value="">Select City...</option>
                              <option value="Los Angeles">Los Angeles</option>
                              <option value="New York City">New York City</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Text Layout blocks */}
                      {field.type === 'title' && (
                        <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-1 mt-4">{field.label}</h2>
                      )}

                      {field.type === 'description' && (
                        <p className="text-xs text-slate-400">{field.label}</p>
                      )}

                      {field.type === 'newline' && <div className="h-4"></div>}

                      {field.type === 'pagebreak' && (
                        <div className="border-t border-dashed border-slate-800 text-center py-4 text-xs font-mono text-slate-500 tracking-wider">
                          PAGE BREAK
                        </div>
                      )}

                      {field.type === 'hidden' && (
                        <div className="text-[10px] text-slate-600 bg-slate-900/50 p-2 rounded border border-slate-800/50 font-mono">
                          [Hidden Field: {field.label} = "{field.defaultValue}"]
                        </div>
                      )}

                      {/* Display Validation Error message */}
                      {error && (
                        <span className="text-xs text-rose-500 font-semibold flex items-center gap-1 mt-0.5 animate-pulse">
                          <AlertCircle className="w-3 h-3" />
                          {error}
                        </span>
                      )}
                    </div>
                  )
                })}

                <div className="pt-6 border-t border-slate-800 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewValues({})
                      setFormErrors({})
                    }}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#121b2d] border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    Reset Answers
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30 transition-all"
                  >
                    Submit Form
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Editor Layout */
          <>
            {/* Left Side: Placed Fields Crop Canvas (col-span-8) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Canvas Header bar */}
              <div className="flex items-center justify-between bg-[#0d1321]/40 border border-slate-800 px-6 py-3 rounded-xl backdrop-blur-md">
                <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Drop Canvas
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {placedFields.length} field{placedFields.length !== 1 ? 's' : ''} placed
                </span>
              </div>

              {/* Drag over target dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault()
                  if (e.dataTransfer.types.includes('fieldType')) {
                    setIsDragOver(true)
                  }
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setIsDragOver(false)
                  const source = e.dataTransfer.getData('source')
                  if (source === 'palette') {
                    const type = e.dataTransfer.getData('fieldType')
                    addField(type)
                  }
                }}
                className={`min-h-[450px] rounded-2xl border-2 border-dashed flex flex-col gap-4 p-6 transition-all duration-300 relative ${
                  isDragOver
                    ? 'border-blue-500 bg-blue-500/5 shadow-2xl shadow-blue-500/5'
                    : placedFields.length === 0
                    ? 'border-slate-800 bg-slate-900/10 items-center justify-center text-center py-20'
                    : 'border-slate-800 bg-[#0c101b]/50'
                }`}
              >
                {placedFields.length === 0 ? (
                  /* Empty state drops zones */
                  <div className="max-w-sm pointer-events-none flex flex-col items-center">
                    <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
                      <Move className="w-6 h-6 animate-bounce" />
                    </div>
                    <h3 className="text-base font-semibold text-white">Build your form</h3>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      Drag elements from the right field palette panel and drop them here.
                    </p>
                    <div className="mt-4 px-3 py-1.5 rounded-lg border border-slate-800 bg-[#0d1321]/50 text-[10px] font-mono text-slate-500">
                      Drag elements from right panel &rarr;
                    </div>
                  </div>
                ) : (
                  /* Placed fields list mapping */
                  placedFields.map((field, index) => {
                    const template = getFieldTemplate(field.type)
                    const isSelected = selectedFieldId === field.id
                    const FieldIcon = template?.icon || Type

                    return (
                      <div
                        key={field.id}
                        draggable
                        onDragStart={(e) => handleCanvasDragStart(e, index)}
                        onDragEnd={handleCanvasDragEnd}
                        onDragOver={(e) => {
                          e.preventDefault()
                          const source = e.dataTransfer.getData('source')
                          if (source === 'canvas' && draggedItemIndex !== null && draggedItemIndex !== index) {
                            moveField(draggedItemIndex, index)
                            setDraggedItemIndex(index)
                          }
                        }}
                        onClick={() => {
                          setSelectedFieldId(field.id)
                          setActiveRightTab('options')
                        }}
                        className={`group rounded-xl border p-4 cursor-pointer relative transition-all duration-200 select-none ${
                          isSelected
                            ? 'bg-blue-600/10 border-blue-500 shadow-lg shadow-blue-950/20'
                            : draggedItemIndex === index
                            ? 'opacity-30 border-blue-600 border-dashed bg-blue-900/10'
                            : 'bg-[#101625]/80 border-slate-800 hover:border-slate-700 hover:bg-[#131b2e]'
                        }`}
                      >
                        {/* Action Icons in the top-right */}
                        <div className="absolute top-3 right-3 flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                          {/* Drag handle */}
                          <div
                            title="Drag to reorder"
                            className="p-1 text-slate-400 hover:text-white cursor-grab active:cursor-grabbing hover:bg-slate-800 rounded transition-colors"
                          >
                            <Move className="w-3.5 h-3.5" />
                          </div>
                          
                          {/* Edit Config */}
                          <button
                            title="Edit field settings"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedFieldId(field.id)
                              setActiveRightTab('options')
                            }}
                            className={`p-1 rounded transition-colors ${
                              isSelected
                                ? 'text-blue-400 hover:text-blue-300'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800'
                            }`}
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>

                          {/* Duplicate */}
                          <button
                            title="Duplicate Field"
                            onClick={(e) => {
                              e.stopPropagation()
                              duplicateField(field.id, index)
                            }}
                            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete */}
                          <button
                            title="Remove Field"
                            onClick={(e) => {
                              e.stopPropagation()
                              setDeleteConfirmId(field.id)
                            }}
                            className="p-1 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Inline Delete Confirmation Overlay */}
                        {deleteConfirmId === field.id && (
                          <div className="absolute inset-0 bg-[#0d1321]/95 backdrop-blur-sm z-10 rounded-xl flex items-center justify-between px-6">
                            <span className="text-xs text-slate-300 flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 text-rose-500" />
                              Delete this element? This cannot be undone.
                            </span>
                            <div className="flex gap-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setDeleteConfirmId(null)
                                }}
                                className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-300"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  deleteField(field.id)
                                }}
                                className="px-3 py-1 rounded bg-rose-600 hover:bg-rose-500 text-[11px] font-semibold text-white"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Field Badge / Type Indicator */}
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bg-slate-800 text-[9px] font-semibold uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded flex items-center gap-1 border border-slate-700/50">
                            <FieldIcon className="w-2.5 h-2.5 text-blue-400" />
                            {template?.name}
                          </span>
                          {field.required && (
                            <span className="bg-rose-500/10 text-[9px] font-semibold uppercase text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded">
                              Required
                            </span>
                          )}
                        </div>

                        {/* Input Preview Render */}
                        <div className="pr-24">
                          <span className="text-sm font-semibold text-slate-200">
                            {field.label}
                          </span>
                          
                          {/* Structural fields text details */}
                          {field.type === 'title' && (
                            <div className="h-0.5 bg-slate-800 w-full mt-2"></div>
                          )}
                          {field.type === 'description' && (
                            <p className="text-xs text-slate-400 mt-0.5 italic leading-relaxed">{field.label}</p>
                          )}

                          {/* Render placeholders or defaults below label */}
                          {field.type !== 'title' && field.type !== 'description' && field.type !== 'newline' && field.type !== 'pagebreak' && (
                            <p className="text-xs text-slate-500 mt-1 font-mono">
                              {field.type === 'hidden'
                                ? `value: "${field.defaultValue}"`
                                : field.placeholder
                                ? `placeholder: "${field.placeholder}"`
                                : `type: ${field.type}`}
                            </p>
                          )}

                          {/* Choice Options list preview */}
                          {field.options && field.options.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {field.options.map((opt, oIdx) => (
                                <span
                                  key={oIdx}
                                  className="text-[10px] font-medium bg-[#1e293b]/50 border border-slate-800 text-slate-300 px-2 py-0.5 rounded"
                                >
                                  {opt}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>

            {/* Right Side: Field Palette & Field Options (col-span-4) */}
            <div className="lg:col-span-4 flex flex-col gap-6 sticky top-28">
              {/* Tab Header for right panel */}
              <div className="bg-[#101625]/90 border border-slate-800 p-1 rounded-xl flex shadow-lg">
                <button
                  onClick={() => setActiveRightTab('add')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    activeRightTab === 'add'
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Fields
                </button>
                <button
                  onClick={() => {
                    if (selectedFieldId) {
                      setActiveRightTab('options')
                    } else {
                      showToast('Select a placed field to edit options')
                    }
                  }}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    activeRightTab === 'options'
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <SettingsIcon className="w-3.5 h-3.5" />
                  Field Options
                </button>
              </div>

              {/* Sidebar content panels */}
              <div className="glass border border-slate-800 rounded-2xl p-5 shadow-2xl min-h-[420px] max-h-[600px] overflow-y-auto">
                {activeRightTab === 'add' ? (
                  /* Tab 1: Add Fields Palette */
                  <div className="space-y-6">
                    {categories.map((cat) => {
                      const fieldsInCat = PALETTE_FIELDS.filter(f => f.category === cat)
                      return (
                        <div key={cat}>
                          <h4 className="text-[10px] font-bold tracking-wider uppercase text-slate-500 mb-3 px-1">
                            {cat}
                          </h4>
                          <div className="grid grid-cols-2 gap-3">
                            {fieldsInCat.map((field) => {
                              const TileIcon = field.icon
                              return (
                                <div
                                  key={field.type}
                                  draggable
                                  onDragStart={(e) => handlePaletteDragStart(e, field.type)}
                                  onClick={() => addField(field.type)}
                                  className="flex items-center gap-3 p-3 bg-[#0d1321]/80 hover:bg-[#121a2f] border border-slate-800/80 hover:border-blue-500/40 rounded-xl cursor-grab active:cursor-grabbing hover:scale-[1.02] active:scale-[0.98] transition-all group"
                                >
                                  <div className="bg-[#121b2d] group-hover:bg-blue-600/10 p-2 rounded-lg text-slate-400 group-hover:text-blue-400 border border-slate-800 transition-colors">
                                    <TileIcon className="w-4 h-4" />
                                  </div>
                                  <span className="text-[11px] font-medium text-slate-300 group-hover:text-slate-200">
                                    {field.name}
                                  </span>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  /* Tab 2: Field Options Editor */
                  (() => {
                    const field = placedFields.find(f => f.id === selectedFieldId)
                    if (!field) {
                      return (
                        <div className="h-full flex flex-col items-center justify-center text-center py-20 text-slate-500">
                          <Edit3 className="w-8 h-8 mx-auto text-slate-700 mb-2" />
                          <p className="text-xs">No element selected.</p>
                          <p className="text-[10px] text-slate-600 mt-1 max-w-[200px]">
                            Click edit icon or select a card on the canvas to configure options here.
                          </p>
                        </div>
                      )
                    }

                    const template = getFieldTemplate(field.type)

                    return (
                      <div className="space-y-5">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                          <div>
                            <h3 className="text-sm font-bold text-white">Configure Element</h3>
                            <span className="text-[10px] text-slate-500 font-mono">{field.id}</span>
                          </div>
                          <span className="bg-blue-600/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded text-[10px] font-semibold uppercase">
                            {template?.name}
                          </span>
                        </div>

                        {/* Config: Label */}
                        {field.type !== 'newline' && field.type !== 'pagebreak' && (
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                              Label / Text Content
                            </label>
                            <input
                              type="text"
                              value={field.label}
                              onChange={(e) => updateFieldConfig(field.id, 'label', e.target.value)}
                              className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-slate-100 transition-colors"
                            />
                          </div>
                        )}

                        {/* Config: Placeholder */}
                        {template?.hasPlaceholder && (
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                              Placeholder Text
                            </label>
                            <input
                              type="text"
                              value={field.placeholder}
                              onChange={(e) => updateFieldConfig(field.id, 'placeholder', e.target.value)}
                              className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-slate-100 transition-colors"
                            />
                          </div>
                        )}

                        {/* Config: Default Value */}
                        {template?.hasDefault && (
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                              Default Value
                            </label>
                            <input
                              type="text"
                              value={field.defaultValue}
                              onChange={(e) => updateFieldConfig(field.id, 'defaultValue', e.target.value)}
                              className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-slate-100 transition-colors"
                            />
                          </div>
                        )}

                        {/* Config: Min / Max Characters */}
                        {template?.hasMinMax && (
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                                Min Characters
                              </label>
                              <input
                                type="number"
                                value={field.minChars || 0}
                                onChange={(e) => updateFieldConfig(field.id, 'minChars', parseInt(e.target.value) || 0)}
                                className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-slate-100 transition-colors font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                                Max Characters
                              </label>
                              <input
                                type="number"
                                value={field.maxChars || 0}
                                onChange={(e) => updateFieldConfig(field.id, 'maxChars', parseInt(e.target.value) || 0)}
                                className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-slate-100 transition-colors font-mono"
                              />
                            </div>
                          </div>
                        )}

                        {/* Config: Options list */}
                        {template?.hasOptions && (
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                              Option Selections
                            </label>
                            <div className="space-y-2">
                              {field.options && field.options.map((opt, oIdx) => (
                                <div key={oIdx} className="flex gap-2">
                                  <input
                                    type="text"
                                    value={opt}
                                    onChange={(e) => {
                                      const updated = [...field.options]
                                      updated[oIdx] = e.target.value
                                      updateFieldConfig(field.id, 'options', updated)
                                    }}
                                    className="flex-1 bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-3 py-1.5 text-xs text-slate-100 transition-colors"
                                  />
                                  <button
                                    onClick={() => {
                                      const updated = field.options.filter((_, idx) => idx !== oIdx)
                                      updateFieldConfig(field.id, 'options', updated)
                                    }}
                                    disabled={field.options.length <= 1}
                                    className="p-1.5 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              ))}
                              <button
                                onClick={() => {
                                  const updated = [...field.options, `Option ${field.options.length + 1}`]
                                  updateFieldConfig(field.id, 'options', updated)
                                }}
                                className="w-full py-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-850 hover:border-slate-700 text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center justify-center gap-1 transition-all mt-2"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                Add Option Row
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Config: Layout Styling Classes */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase">
                            Custom CSS Classes
                          </label>
                          <input
                            type="text"
                            value={field.cssClass || ''}
                            onChange={(e) => updateFieldConfig(field.id, 'cssClass', e.target.value)}
                            placeholder="e.g. w-full, p-4, shadow-sm"
                            className="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-sm text-slate-100 font-mono transition-colors"
                          />
                        </div>

                        {/* Config: Required parameter toggle */}
                        {field.type !== 'title' && field.type !== 'description' && field.type !== 'newline' && field.type !== 'pagebreak' && field.type !== 'hidden' && (
                          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/30 border border-slate-800">
                            <div>
                              <h4 className="text-xs font-semibold text-white">Required Input</h4>
                              <p className="text-[10px] text-slate-500 mt-0.5">Force users to complete this field</p>
                            </div>
                            <div
                              onClick={() => updateFieldConfig(field.id, 'required', !field.required)}
                              className={`w-9 h-5 rounded-full flex items-center px-0.5 cursor-pointer transition-colors ${
                                field.required ? 'bg-blue-600' : 'bg-slate-800'
                              }`}
                            >
                              <div
                                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                                  field.required ? 'translate-x-4' : 'translate-x-0'
                                }`}
                              ></div>
                            </div>
                          </div>
                        )}

                        {/* Danger Remove Element button */}
                        <div className="pt-4 border-t border-slate-800 mt-4">
                          <button
                            onClick={() => setDeleteConfirmId(field.id)}
                            className="w-full py-2.5 rounded-xl border border-rose-500/30 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            Remove Element
                          </button>
                        </div>
                      </div>
                    )
                  })()
                )}
              </div>
            </div>
          </>
        )}
      </main>

      {/* Sticky footer actions bar */}
      <footer className="fixed bottom-0 left-0 right-0 border-t border-slate-800 bg-[#0d1321]/90 backdrop-blur-md px-6 py-4 flex items-center justify-between z-40">
        <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between">
          <button
            onClick={handleCancel}
            className="px-5 py-2 rounded-lg text-xs font-semibold border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-200 transition-colors"
          >
            Cancel
          </button>
          
          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30 flex items-center gap-1.5 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <FileJson className="w-4 h-4" />
            Next (Serialize)
          </button>
        </div>
      </footer>

      {/* Live Toast Message Box */}
      {toastMessage && (
        <div className="fixed bottom-20 right-6 bg-blue-600 border border-blue-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 z-50 animate-bounce">
          <Check className="w-4 h-4" />
          {toastMessage}
        </div>
      )}

      {/* Serialized JSON Schema Modal */}
      {jsonSchemaModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0c101b] border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                  <FileJson className="w-5 h-5 text-blue-400" />
                  Form Schema Output JSON
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Use this schema config for API or database storage</p>
              </div>
              <button
                onClick={() => setJsonSchemaModal(null)}
                className="p-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Code viewer */}
            <div className="p-6 overflow-y-auto flex-1 font-mono text-xs text-blue-300 bg-[#060911] leading-relaxed">
              <pre className="whitespace-pre-wrap">{jsonSchemaModal}</pre>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-800 bg-[#0d1321]/50 flex justify-end gap-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(jsonSchemaModal)
                  showToast('Copied to Clipboard')
                }}
                className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-all flex items-center gap-1.5"
              >
                <Copy className="w-4 h-4" />
                Copy Schema
              </button>
              <button
                onClick={() => {
                  const blob = new Blob([jsonSchemaModal], { type: 'application/json' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = `${formTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_schema.json`
                  document.body.appendChild(a)
                  a.click()
                  document.body.removeChild(a)
                  URL.revokeObjectURL(url)
                  showToast('Downloaded Schema')
                }}
                className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all flex items-center gap-1.5"
              >
                Download .json
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
