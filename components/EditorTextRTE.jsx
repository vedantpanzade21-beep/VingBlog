import { useEffect, useMemo, useState } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import { Controller } from 'react-hook-form';
import service from '../services/appwrite/databasesConfig';

function useIsDark() {
    const [isDark, setIsDark] = useState(() =>
        document.documentElement.classList.contains('dark')
    );

    useEffect(() => {
        const root = document.documentElement;
        const sync = () => setIsDark(root.classList.contains('dark'));
        const observer = new MutationObserver(sync);
        observer.observe(root, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    return isDark;
}

async function uploadEditorFile(file) {
    const uploaded = await service.createFile({ file });
    const view = service.getPreviewFile({ fileId: uploaded.$id });

    if (!view) {
        throw new Error('The file uploaded, but Appwrite did not return a view URL.');
    }

    return String(view);
}

export default function EditorTextRTE({
    name,
    control,
    label,
    defaultValue = '',
    ...props
}) {
    const isDark = useIsDark();

    const init = useMemo(() => ({
        height: 560,
        menubar: 'file edit view insert format tools table help',
        promotion: false,
        browser_spellcheck: true,
        skin: isDark ? 'oxide-dark' : 'oxide',
        content_css: isDark ? 'dark' : 'default',
        plugins: [
            'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
            'preview', 'anchor', 'searchreplace', 'visualblocks', 'code',
            'fullscreen', 'insertdatetime', 'media', 'table', 'help',
            'wordcount', 'codesample', 'emoticons', 'directionality',
            'quickbars', 'autosave'
        ],
        toolbar: [
            'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | forecolor backcolor',
            'alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | blockquote',
            'link image media table codesample | hr charmap emoticons | removeformat | searchreplace visualblocks code fullscreen preview'
        ],
        toolbar_mode: 'sliding',
        quickbars_selection_toolbar: 'bold italic underline | blocks | quicklink blockquote',
        quickbars_insert_toolbar: 'image media table codesample hr',
        image_caption: true,
        image_advtab: true,
        image_title: true,
        automatic_uploads: true,
        paste_data_images: true,
        file_picker_types: 'image media',
        link_default_target: '_blank',
        link_assume_external_targets: 'https',
        table_default_styles: { width: '100%' },
        codesample_languages: [
            { text: 'JavaScript', value: 'javascript' },
            { text: 'HTML', value: 'markup' },
            { text: 'CSS', value: 'css' },
            { text: 'Python', value: 'python' },
            { text: 'Java', value: 'java' },
            { text: 'C', value: 'c' },
            { text: 'C++', value: 'cpp' },
            { text: 'C#', value: 'csharp' },
            { text: 'PHP', value: 'php' },
            { text: 'SQL', value: 'sql' },
            { text: 'Bash', value: 'bash' },
            { text: 'JSON', value: 'json' }
        ],
        content_style: `
            body {
                background-color: ${isDark ? '#18181b' : '#ffffff'};
                color: ${isDark ? '#e4e4e7' : '#27272a'};
                font-family: Inter, Arial, sans-serif;
                font-size: 16px;
                line-height: 1.75;
                margin: 16px;
            }
            a { color: var(--accent-color, #0891b2); }
            img, video { max-width: 100%; height: auto; border-radius: 12px; }
            blockquote {
                border-left: 4px solid var(--accent-color, #0891b2);
                margin: 1rem 0;
                padding-left: 1rem;
                color: ${isDark ? '#d4d4d8' : '#3f3f46'};
            }
            pre {
                background: ${isDark ? '#09090b' : '#18181b'};
                color: #e4e4e7;
                border-radius: 12px;
                padding: 14px;
                overflow-x: auto;
            }
            table { border-collapse: collapse; width: 100%; }
            td, th { border: 1px solid ${isDark ? '#3f3f46' : '#d4d4d8'}; padding: 8px; }
        `,
        images_upload_handler: async (blobInfo) => {
            const blob = blobInfo.blob();
            const file = new File(
                [blob],
                blobInfo.filename(),
                { type: blob.type || 'image/png' }
            );
            return uploadEditorFile(file);
        },
        file_picker_callback: (callback, _value, meta) => {
            if (meta.filetype !== 'image' && meta.filetype !== 'media') return;

            const input = document.createElement('input');
            input.type = 'file';
            input.accept = meta.filetype === 'image' ? 'image/*' : 'video/*';
            input.onchange = async () => {
                const file = input.files?.[0];
                if (!file) return;

                try {
                    const url = await uploadEditorFile(file);
                    callback(url, { title: file.name });
                } catch (error) {
                    console.error('Editor upload failed:', error);
                    window.alert('Upload failed. Stay logged in, and make sure the Appwrite bucket allows file uploads.');
                }
            };
            input.click();
        }
    }), [isDark]);

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={name}
                    className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-100"
                >
                    {label}
                </label>
            )}

            <div className="overflow-hidden rounded-xl border border-gray-300 dark:border-zinc-700">
                <Controller
                    name={name}
                    control={control}
                    defaultValue={defaultValue}
                    {...props}
                    render={({ field }) => (
                        <Editor
                            key={isDark ? 'dark-editor' : 'light-editor'}
                            value={field.value || ''}
                            onEditorChange={(content) => field.onChange(content)}
                            onBlur={field.onBlur}
                            apiKey="8cskswe7lx0clplhrnfwikyey4anusvjl1wlxmbgyrx9zcyo"
                            init={init}
                        />
                    )}
                />
            </div>

            <p className="mt-2 text-xs text-gray-500 dark:text-zinc-400">
                Headings, lists, links, tables, code blocks, and media. Pasted or inserted images upload to Appwrite.
            </p>
        </div>
    );
}
