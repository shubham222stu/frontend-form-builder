<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FormBuilderController extends Controller
{
    /**
     * Display the Form Builder workspace.
     */
    public function index()
    {
        return view('form-builder.editor');
    }

    /**
     * Submit and dynamically validate the form values against the generated JSON schema.
     */
    public function submit(Request $request)
    {
        // For production, load your JSON schema (e.g. from database or file storage)
        // Here we assume the schema string was passed alongside the values (or retrieved)
        $schemaJson = $request->input('form_schema_config');
        
        if (!$schemaJson) {
            return back()->withErrors(['error' => 'Form configuration schema is missing.']);
        }

        $schema = json_decode($schemaJson, true);
        
        if (json_last_error() !== JSON_ERROR_NONE) {
            return back()->withErrors(['error' => 'Invalid form configuration schema format.']);
        }

        // Build validation rules dynamically
        $rules = [];
        $messages = [];

        foreach ($schema['fields'] as $field) {
            $fieldId = $field['id'];
            $fieldType = $field['type'];
            
            // Skip structural layout items that do not hold input values
            if (in_array($fieldType, ['title', 'description', 'newline', 'pagebreak'])) {
                continue;
            }

            $fieldRules = [];

            // Required validation rule
            if ($field['required'] ?? false) {
                $fieldRules[] = 'required';
                $messages["{$fieldId}.required"] = "The '{$field['label']}' field is required.";
            } else {
                $fieldRules[] = 'nullable';
            }

            // Email validation rule
            if ($fieldType === 'email') {
                $fieldRules[] = 'email';
                $messages["{$fieldId}.email"] = "The '{$field['label']}' field must be a valid email address.";
            }

            // Numeric validation rule
            if ($fieldType === 'number') {
                $fieldRules[] = 'numeric';
                $messages["{$fieldId}.numeric"] = "The '{$field['label']}' field must be a number.";
            }

            // Character length rules (Text, Text Area)
            if (in_array($fieldType, ['text', 'textarea'])) {
                if (isset($field['validation']['min_characters'])) {
                    $min = $field['validation']['min_characters'];
                    $fieldRules[] = "min:{$min}";
                    $messages["{$fieldId}.min"] = "The '{$field['label']}' field must be at least {$min} characters.";
                }
                if (isset($field['validation']['max_characters'])) {
                    $max = $field['validation']['max_characters'];
                    $fieldRules[] = "max:{$max}";
                    $messages["{$fieldId}.max"] = "The '{$field['label']}' field cannot exceed {$max} characters.";
                }
            }

            // Location combined checks
            if ($fieldType === 'state_city') {
                $rules["{$fieldId}.state"] = $field['required'] ? ['required', 'string'] : ['nullable', 'string'];
                $rules["{$fieldId}.city"] = $field['required'] ? ['required', 'string'] : ['nullable', 'string'];
                continue;
            }

            $rules[$fieldId] = $fieldRules;
        }

        // Validate the incoming requests
        $validatedData = $request->validate($rules, $messages);

        // Process the validated input (e.g. store in database, dispatch email, etc.)
        return back()->with([
            'success' => 'Form submitted successfully!',
            'submitted_values' => $validatedData
        ]);
    }
}
