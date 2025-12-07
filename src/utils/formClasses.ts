/**
 * Common form classes for Tailwind CSS
 * These are reusable class combinations for forms
 */

export const formClasses = {
  form: 'p-5 bg-white rounded-lg max-w-[400px] max-h-[80vh] overflow-y-auto',
  formHeader: 'mb-6 pb-4 border-b border-gray-200',
  formTitle: 'm-0 mb-1 text-lg font-semibold text-gray-900',
  formDescription: 'm-0 text-sm text-gray-500',
  formGroup: 'mb-5',
  label: 'block mb-1.5 text-sm font-medium text-gray-700',
  input: 'w-full px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10',
  inputError: 'w-full px-3 py-2 border border-red-500 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10',
  textarea: 'w-full px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10 resize-y min-h-[80px]',
  select: 'w-full px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10',
  errorMessage: 'block mt-1 text-xs text-red-500',
  hint: 'block mt-1 text-xs text-gray-500',
  required: 'text-red-500',
  formActions: 'flex gap-3 justify-end mt-6 pt-4 border-t border-gray-200',
  btnPrimary: 'px-5 py-2.5 bg-primary-500 text-white rounded-md text-sm font-medium hover:bg-primary-600 transition-colors',
  btnSecondary: 'px-5 py-2.5 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors',
  btnRemove: 'w-6 h-6 flex items-center justify-center text-red-500 text-xl leading-none bg-transparent border-none cursor-pointer rounded transition-colors hover:bg-red-50',
  metadataInputGroup: 'flex gap-2 mb-2',
  metadataList: 'mt-2 flex flex-col gap-1.5',
  metadataItem: 'flex items-center gap-2 px-2.5 py-1.5 bg-gray-100 rounded text-sm',
  metadataKey: 'font-semibold text-gray-700',
  metadataValue: 'flex-1 text-gray-500',
  checkboxLabel: 'flex items-center gap-2 cursor-pointer',
  checkbox: 'w-[18px] h-[18px] cursor-pointer',
};

