#!/usr/bin/env node
// Zero-dependency validator for Printable Parts Library part.json files.
// Node ES module. Uses node: built-ins only. Importing this file does no work:
// the command-line behaviour is guarded at the bottom.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SLUG = /^[a-z0-9][a-z0-9-]{0,62}$/;
const MATERIALS = ['PLA', 'PETG', 'ABS', 'ASA', 'TPU', 'PA', 'PC'];
const KINDS = ['spec_page', 'calipers', 'drawing'];
const TIERS = ['cosmetic', 'functional'];
const STATUSES = ['unverified', 'verified'];
const RESULTS = ['fit', 'measured'];
const PHOTO = /\.(jpg|jpeg|png)$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const PLAIN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

const KEYS = ['schema_version', 'slug', 'category', 'title', 'oem_part_numbers', 'compatible_models',
  'measurement_sources', 'dimensions_mm', 'material', 'print_settings', 'license', 'safety_tier',
  'files', 'status', 'fit_evidence', 'notes'];

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

function plainName(value, ext) {
  if (!isStr(value)) return false;
  if (value.includes('/') || value.includes('\\') || value.includes('..')) return false;
  if (!PLAIN.test(value)) return false;
  return value.toLowerCase().endsWith(ext);
}

/**
 * Validate a parsed part.json value.
 * @returns {string[]} errors, each naming the offending field by its dotted path.
 *   Never throws, whatever the input is.
 */
export function validatePart(obj) {
  const errors = [];
  const add = (field, why) => errors.push(field + ': ' + why);

  if (!isObject(obj)) {
    return ['part: expected an object, got ' + (obj === null ? 'null' : Array.isArray(obj) ? 'array' : typeof obj)];
  }

  for (const key of Object.keys(obj)) {
    if (!KEYS.includes(key)) add(key, 'is not a recognised field');
  }

  for (const key of KEYS) {
    if (key === 'notes') continue;
    if (!(key in obj)) add(key, 'is required');
  }

  if ('schema_version' in obj && obj.schema_version !== 1) add('schema_version', 'must be the integer 1');

  for (const key of ['slug', 'category']) {
    if (key in obj && !(typeof obj[key] === 'string' && SLUG.test(obj[key]))) {
      add(key, 'must match ^[a-z0-9][a-z0-9-]{0,62}$');
    }
  }

  if ('title' in obj) {
    if (!isStr(obj.title)) add('title', 'must be a non-empty string');
    else if (obj.title.length > 120) add('title', 'must be at most 120 characters');
  }

  if ('oem_part_numbers' in obj) {
    const v = obj.oem_part_numbers;
    if (!Array.isArray(v) || v.length === 0) add('oem_part_numbers', 'must be a non-empty array');
    else {
      v.forEach((n, i) => {
        if (!isStr(n)) add('oem_part_numbers[' + i + ']', 'must be a non-empty string');
      });
      const strs = v.filter(isStr);
      if (new Set(strs).size !== strs.length) add('oem_part_numbers', 'must not contain duplicates');
    }
  }

  if ('compatible_models' in obj) {
    const v = obj.compatible_models;
    if (!Array.isArray(v) || v.length === 0) add('compatible_models', 'must be a non-empty array');
    else {
      v.forEach((m, i) => {
        if (!isObject(m)) { add('compatible_models[' + i + ']', 'must be an object'); return; }
        if (!isStr(m.brand)) add('compatible_models[' + i + '].brand', 'must be a non-empty string');
        if (!isStr(m.model)) add('compatible_models[' + i + '].model', 'must be a non-empty string');
      });
    }
  }

  if ('measurement_sources' in obj) {
    const v = obj.measurement_sources;
    if (!Array.isArray(v) || v.length === 0) add('measurement_sources', 'must be a non-empty array');
    else {
      v.forEach((s, i) => {
        if (!isObject(s)) { add('measurement_sources[' + i + ']', 'must be an object'); return; }
        if (!KINDS.includes(s.kind)) add('measurement_sources[' + i + '].kind', 'must be one of ' + KINDS.join(', '));
        if (!isStr(s.ref)) add('measurement_sources[' + i + '].ref', 'must be a non-empty string');
        else if (s.kind === 'spec_page' && !s.ref.startsWith('https://')) {
          add('measurement_sources[' + i + '].ref', 'must start with https:// for a spec_page');
        }
      });
    }
  }

  if ('dimensions_mm' in obj) {
    const d = obj.dimensions_mm;
    if (!isObject(d)) add('dimensions_mm', 'must be an object with x, y and z');
    else {
      for (const axis of ['x', 'y', 'z']) {
        if (!isNum(d[axis])) add('dimensions_mm.' + axis, 'must be a number');
        else if (!(d[axis] > 0)) add('dimensions_mm.' + axis, 'must be greater than 0');
      }
    }
  }

  if ('material' in obj && !MATERIALS.includes(obj.material)) add('material', 'must be one of ' + MATERIALS.join(', '));

  if ('print_settings' in obj) {
    const p = obj.print_settings;
    if (!isObject(p)) add('print_settings', 'must be an object');
    else {
      if (!isNum(p.nozzle_mm) || !(p.nozzle_mm > 0)) add('print_settings.nozzle_mm', 'must be a number above 0');
      if (!isNum(p.layer_height_mm) || p.layer_height_mm < 0.04 || p.layer_height_mm > 0.6) {
        add('print_settings.layer_height_mm', 'must be a number from 0.04 to 0.6');
      }
      if (!isNum(p.infill_percent) || p.infill_percent < 0 || p.infill_percent > 100) {
        add('print_settings.infill_percent', 'must be a number from 0 to 100');
      }
      if (!Number.isInteger(p.perimeters) || p.perimeters < 1) add('print_settings.perimeters', 'must be an integer of at least 1');
      if (typeof p.supports !== 'boolean') add('print_settings.supports', 'must be a boolean');
      if (!isStr(p.orientation)) add('print_settings.orientation', 'must be a non-empty string');
    }
  }

  if ('license' in obj && obj.license !== 'CC-BY-SA-4.0') add('license', 'must be exactly CC-BY-SA-4.0');
  if ('safety_tier' in obj && !TIERS.includes(obj.safety_tier)) add('safety_tier', 'must be one of ' + TIERS.join(', '));

  if ('files' in obj) {
    const f = obj.files;
    if (!isObject(f)) add('files', 'must be an object with source and stl');
    else {
      if (!plainName(f.source, '.scad')) add('files.source', 'must be a plain file name ending in .scad');
      if (!plainName(f.stl, '.stl')) add('files.stl', 'must be a plain file name ending in .stl');
    }
  }

  if ('status' in obj && !STATUSES.includes(obj.status)) add('status', 'must be one of ' + STATUSES.join(', '));

  if ('fit_evidence' in obj) {
    const v = obj.fit_evidence;
    if (!Array.isArray(v)) add('fit_evidence', 'must be an array');
    else {
      v.forEach((e, i) => {
        if (!isObject(e)) { add('fit_evidence[' + i + ']', 'must be an object'); return; }
        if (!(isStr(e.photo) && PHOTO.test(e.photo) && !e.photo.includes('/') && !e.photo.includes('..'))) {
          add('fit_evidence[' + i + '].photo', 'must be a .jpg, .jpeg or .png file name in the part folder');
        }
        if (!(isStr(e.date) && DATE.test(e.date))) add('fit_evidence[' + i + '].date', 'must be a date in YYYY-MM-DD form');
        if (!RESULTS.includes(e.result)) add('fit_evidence[' + i + '].result', 'must be fit or measured');
        if (!isStr(e.printer)) add('fit_evidence[' + i + '].printer', 'must be a non-empty string');
        if (!isStr(e.note)) add('fit_evidence[' + i + '].note', 'must be a non-empty string');
      });
      if ('status' in obj) {
        const hasEvidence = v.length > 0;
        if (obj.status === 'verified' && !hasEvidence) add('status', 'cannot be verified without fit_evidence');
        if (obj.status === 'unverified' && hasEvidence) add('status', 'must be verified when fit_evidence is present');
      }
    }
  } else if (obj.status === 'verified') {
    add('fit_evidence', 'is required when status is verified');
  }

  if ('notes' in obj && typeof obj.notes !== 'string') add('notes', 'must be a string when present');

  return errors;
}

/** Validate a part folder: read its part.json and check the files it names. */
export function validatePartDir(dir) {
  const errors = [];
  const here = path.dirname(fileURLToPath(import.meta.url));
  const base = path.resolve(here, '..');
  const abs = path.isAbsolute(dir) ? dir : path.join(base, dir);
  const jsonPath = path.join(abs, 'part.json');
  let raw;
  try {
    raw = fs.readFileSync(jsonPath, 'utf8');
  } catch {
    return ['part.json: missing in this folder: ' + dir];
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    return ['part.json: is not valid JSON (' + (e && e.message ? e.message : 'parse error') + ')'];
  }
  errors.push(...validatePart(parsed));
  if (isObject(parsed)) {
    const folder = path.basename(abs);
    const parent = path.basename(path.dirname(abs));
    if (isStr(parsed.slug) && parsed.slug !== folder) errors.push('slug: must equal the folder name ' + folder);
    if (isStr(parsed.category) && parsed.category !== parent) errors.push('category: must equal the parent folder name ' + parent);
    if (isObject(parsed.files)) {
      for (const key of ['source', 'stl']) {
        const name = parsed.files[key];
        if (isStr(name) && !fs.existsSync(path.join(abs, name))) errors.push('files.' + key + ': the file ' + name + ' is missing');
      }
    }
    if (Array.isArray(parsed.fit_evidence)) {
      parsed.fit_evidence.forEach((e, i) => {
        if (isObject(e) && isStr(e.photo) && !fs.existsSync(path.join(abs, e.photo))) {
          errors.push('fit_evidence[' + i + '].photo: the file ' + e.photo + ' is missing');
        }
      });
    }
  }
  return errors;
}

/** Every folder two levels under parts/, as repo-relative paths, sorted. */
export function listPartDirs(root) {
  const base = root ? path.resolve(root) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const partsDir = path.join(base, 'parts');
  const out = [];
  let categories;
  try {
    categories = fs.readdirSync(partsDir, { withFileTypes: true });
  } catch {
    return [];
  }
  for (const entry of categories) {
    if (!entry.isDirectory()) continue;
    let children;
    try {
      children = fs.readdirSync(path.join(partsDir, entry.name), { withFileTypes: true });
    } catch {
      continue;
    }
    for (const child of children) {
      if (child.isDirectory()) out.push('parts/' + entry.name + '/' + child.name);
    }
  }
  return out.sort();
}

function main(argv) {
  const root = argv[2] ? path.resolve(argv[2]) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const dirs = listPartDirs(root);
  let failures = 0;
  for (const dir of dirs) {
    const errors = validatePartDir(path.join(root, dir));
    if (errors.length === 0) continue;
    failures += 1;
    for (const error of errors) console.error(dir + ': ' + error);
  }
  if (dirs.length === 0) console.log('no parts found under ' + path.join(root, 'parts'));
  else if (failures === 0) console.log('ok: ' + dirs.length + ' part(s) valid');
  if (failures > 0) process.exitCode = 1;
  return failures;
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) main(process.argv);
