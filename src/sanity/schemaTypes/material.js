export default {
  name: 'material',
  title: 'Ders Materyalleri',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Materyal Başlığı',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Açıklama',
      type: 'text',
    },
    {
      name: 'classLevel',
      title: 'Sınıf Seviyesi',
      type: 'number',
      options: {
        list: [5, 6, 7, 8]
      }
    },
    {
      name: 'category',
      title: 'Materyal Türü', // İsmi değiştirdik
      type: 'string',
      options: {
        list: [
          { title: 'Konu Anlatımı', value: 'Konu Anlatımı' },
          { title: 'Yazılı', value: 'Yazılı' },
          { title: 'Sunum', value: 'Sunum' },
        ],
      },
    },
    {
      name: 'type',
      title: 'Dosya Uzantısı',
      type: 'string',
      options: {
        list: ['PDF', 'DOCX', 'XLSX', 'TEST']
      }
    },
    {
      name: 'file',
      title: 'Dosya Yükle',
      type: 'file',
    },
    {
        name: 'date',
        title: 'Yükleme Tarihi',
        type: 'date'
    }
  ],
}