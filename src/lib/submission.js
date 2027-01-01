// The write that sends one ad in: the submission, plus one on the waiting count (see firestore.rules).
// `photo` is base64. No imports, so scripts/test-rules.js checks the same write the page sends.
export const submission = (root, id, { photo, about, comic, credit }) => ({
  writes: [
    {
      update: {
        name: `${root}/submissions/${id}`,
        fields: {
          photo: { bytesValue: photo },
          about: { stringValue: about },
          comic: { stringValue: comic },
          credit: { stringValue: credit },
          ownPhoto: { booleanValue: true },
        },
      },
      updateTransforms: [{ fieldPath: 'sent', setToServerValue: 'REQUEST_TIME' }],
      currentDocument: { exists: false },
    },
    {
      update: { name: `${root}/counters/submissions`, fields: { last: { stringValue: id } } },
      updateMask: { fieldPaths: ['last'] },
      updateTransforms: [{ fieldPath: 'waiting', increment: { integerValue: '1' } }],
    },
  ],
})
