import Promise from 'promise-polyfill'
import objectAssign from 'object-assign'

if (!window.Promise) {
  window.Promise = Promise
}

Object.assign = objectAssign
