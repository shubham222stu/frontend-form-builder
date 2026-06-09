@props([
    'type' => 'title', // 'title' | 'description' | 'newline' | 'pagebreak' | 'hidden'
    'id' => '',
    'label' => '',
    'defaultValue' => '',
    'cssClass' => ''
])

@if($type === 'title')
    <h2 class="{{ $cssClass ?: 'text-2xl font-bold border-b border-slate-800 pb-2 mt-4' }}">
        {{ $label }}
    </h2>
@elseif($type === 'description')
    <p class="{{ $cssClass ?: 'text-sm text-slate-400' }}">
        {{ $label }}
    </p>
@elseif($type === 'newline')
    <div class="{{ $cssClass ?: 'h-4' }}"></div>
@elseif($type === 'pagebreak')
    <div class="{{ $cssClass ?: 'border-t border-dashed border-slate-800 my-6' }}"></div>
@elseif($type === 'hidden')
    <input 
        type="hidden" 
        id="{{ $id }}" 
        name="{{ $id }}" 
        value="{{ old($id, $defaultValue) }}"
    />
@endif
