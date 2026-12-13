// Reference data mirrored from the backend seed data (HasData). Ids are the API contract.
export const GOVERNORATES = [
  { id: 1, name: 'القاهرة' },
  { id: 2, name: 'الإسكندرية' },
  { id: 3, name: 'بورسعيد' },
  { id: 4, name: 'السويس' },
  { id: 5, name: 'البحر الأحمر' },
  { id: 6, name: 'دمياط' },
  { id: 7, name: 'الدقهلية' },
  { id: 8, name: 'الشرقية' },
  { id: 9, name: 'الإسماعيلية' },
  { id: 10, name: 'الجيزة' },
  { id: 11, name: 'المنوفية' },
  { id: 12, name: 'القليوبية' },
  { id: 13, name: 'البحيرة' },
  { id: 14, name: 'الغربية' },
  { id: 15, name: 'الأقصر' },
  { id: 16, name: 'أسيوط' },
  { id: 17, name: 'بني سويف' },
  { id: 18, name: 'الفيوم' },
  { id: 19, name: 'المنيا' },
  { id: 20, name: 'سوهاج' },
  { id: 21, name: 'قنا' },
  { id: 22, name: 'كفر الشيخ' },
  { id: 23, name: 'مطروح' },
  { id: 24, name: 'أسوان' },
  { id: 25, name: 'شمال سيناء' },
  { id: 26, name: 'جنوب سيناء' },
  { id: 27, name: 'الوادي الجديد' },
]

export const BLOOD_GROUPS = [
  { id: 1, code: 'A+' },
  { id: 2, code: 'A-' },
  { id: 3, code: 'B+' },
  { id: 4, code: 'B-' },
  { id: 5, code: 'AB+' },
  { id: 6, code: 'AB-' },
  { id: 7, code: 'O+' },
  { id: 8, code: 'O-' },
]

// Display only: the design shows a true minus sign (A−). Send the original code (A-) to the API.
export function formatBloodGroup(code) {
  return code.replace('-', '−')
}