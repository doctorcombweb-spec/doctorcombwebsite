import {defineType, defineArrayMember} from 'sanity'

export default defineType({
  title: 'Block Content',
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      title: 'Block',
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'H2 (Section Heading)', value: 'h2'},
        {title: 'H3 (Subheading)', value: 'h3'},
        {title: 'Quote', value: 'blockquote'},
      ],
      lists: [{title: 'Bullet', value: 'bullet'}, {title: 'Numbered', value: 'number'}],
      marks: {
        decorators: [
          {title: 'Strong', value: 'strong'},
          {title: 'Emphasis', value: 'em'},
        ],
        annotations: [
          {
            title: 'URL',
            name: 'link',
            type: 'object',
            fields: [
              {
                title: 'URL',
                name: 'href',
                type: 'url',
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      options: {hotspot: true},
      fields: [
        {
          name: 'caption',
          title: 'Caption',
          type: 'string',
        },
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        },
      ],
    }),
    defineArrayMember({
      name: 'pullQuote',
      title: 'Pull Quote',
      type: 'object',
      fields: [
        {
          name: 'quote',
          title: 'Quote Text',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'attribution',
          title: 'Attribution (e.g. DOCTOR COMB)',
          type: 'string',
          initialValue: 'DOCTOR COMB',
        },
      ],
      preview: {
        select: {title: 'quote', subtitle: 'attribution'},
      },
    }),
    defineArrayMember({
      name: 'comparisonTable',
      title: 'Comparison Table',
      type: 'object',
      fields: [
        {
          name: 'headers',
          title: 'Column Headers',
          type: 'array',
          of: [{type: 'string'}],
          validation: (Rule) => Rule.min(2),
        },
        {
          name: 'rows',
          title: 'Table Rows',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'tableRow',
              fields: [
                {
                  name: 'cells',
                  title: 'Row Cells (in same order as headers)',
                  type: 'array',
                  of: [{type: 'string'}],
                },
              ],
              preview: {
                select: {cells: 'cells'},
                prepare({cells}: {cells?: string[]}) {
                  return {title: (cells || []).join(' | ') || 'Empty row'}
                },
              },
            },
          ],
        },
      ],
      preview: {
        select: {headers: 'headers', rows: 'rows'},
        prepare({headers, rows}: {headers?: string[]; rows?: unknown[]}) {
          return {
            title: `Table: ${(headers || []).join(' • ') || 'Untitled'}`,
            subtitle: `${(rows || []).length} rows`,
          }
        },
      },
    }),
  ],
})
