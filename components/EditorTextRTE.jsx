
import React from 'react';
import { Editor } from '@tinymce/tinymce-react';
import { Controller } from 'react-hook-form';

export default function EditorTextRTE({
    name,
    control,
    label,
    defaultValue = "",
    ...props
}) {
    return (
        <div className='bg-gray-100 dark:bg-zinc-900'>
            {label && <label htmlFor={name}>{label}</label>}

            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue}
                {...props}
                render={({ field }) => (
                    <Editor
                        value={field.value || ""}
                        onEditorChange={(content) => {
                            field.onChange(content);
                        }}
                        onBlur={field.onBlur}
                        apiKey='8cskswe7lx0clplhrnfwikyey4anusvjl1wlxmbgyrx9zcyo'
                        init={{
                            height: 500,
                            menubar: true,
                            plugins: [
                                'advlist',
                                'autolink',
                                'lists',
                                'link',
                                'image',
                                'charmap',
                                'preview',
                                'anchor',
                                'searchreplace',
                                'visualblocks',
                                'code',
                                'fullscreen',
                                'insertdatetime',
                                'media',
                                'table',
                                'help',
                                'wordcount'
                            ],
                            toolbar:
                                'undo redo | formatselect | bold italic backcolor | ' +
                                'alignleft aligncenter alignright alignjustify | ' +
                                'bullist numlist outdent indent | removeformat | help'
                        }}
                    />
                )}
            />
        </div>
    );
}
