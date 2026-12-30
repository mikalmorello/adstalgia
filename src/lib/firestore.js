// Firestore wraps every value in its type, e.g. { stringValue: 'teal' }.
function unwrap(value) {
  const [type, inner] = Object.entries(value)[0]
  if (type === 'mapValue') return unwrapFields(inner.fields)
  if (type === 'arrayValue') return (inner.values ?? []).map(unwrap)
  if (type === 'integerValue') return Number(inner)
  if (type === 'nullValue') return null
  return inner
}
const unwrapFields = (fields = {}) =>
  Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, unwrap(value)]))

export const adFrom = (document) => ({ ...unwrapFields(document.fields), slug: document.name.split('/').pop() })
