export default {
  '*.js': files => files.map(file => `node --check "${file}"`)
}
