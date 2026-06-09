@props([
    'id',
    'label' => '',
    'options' => [],
    'required' => false,
    'cssClass' => 'w-full',
    'defaultValue' => ''
])

<div class="flex flex-col gap-1.5 {{ $cssClass }}">
    @if($label)
        <label for="{{ $id }}" class="text-sm font-medium text-slate-200">
            {{ $label }}
            @if($required)
                <span class="text-rose-500 text-xs">*</span>
            @endif
        </label>
    @endif
    <select 
        id="{{ $id }}"
        name="{{ $id }}"
        @if($required) required @endif
        class="w-full bg-[#0d1321] border border-slate-800 focus:border-blue-500 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-slate-300 transition-all"
    >
        <option value="">Select option...</option>
        @foreach($options as $option)
            <option value="{{ $option }}" {{ old($id, $defaultValue) == $option ? 'selected' : '' }}>
                {{ $option }}
            </option>
        @endforeach
    </select>
</div>
