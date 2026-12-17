
const { InvalidInputError } = require('../errors');

const MAKS_INT = 2147483647;

const pemeriksa = {
  teks(value, nama, wajib = true, maks = Infinity) {
    if (value === undefined || value === null || value === '') {
      if (wajib) throw new InvalidInputError(`${nama} wajib diisi`);
      return null;
    }

    if (typeof value !== 'string' || value.length > maks) {
      throw new InvalidInputError(`${nama} tidak valid`);
    }

    return value;
  },

  int(value, nama) {
    const hasil = Number(value);

    if (
      !Number.isInteger(hasil) ||
      hasil < 1 ||
      hasil > MAKS_INT
    ) {
      throw new InvalidInputError(`${nama} tidak valid`);
    }

    return hasil;
  },

  number(value, nama, min = 0, max = Infinity) {
    const hasil = Number(value);

    if (
      value === '' ||
      value === null ||
      value === undefined ||
      !Number.isFinite(hasil) ||
      hasil < min ||
      hasil > max
    ) {
      throw new InvalidInputError(`${nama} tidak valid`);
    }

    return hasil;
  },

  tanggal(value, nama) {
    if (
      typeof value !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
      throw new InvalidInputError(`${nama} harus berformat YYYY-MM-DD`);
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      throw new InvalidInputError(`${nama} tidak valid`);
    }

    return date;
  },

  pilihan(value, nama, opsi) {
    if (!opsi.includes(value)) {
      throw new InvalidInputError(`${nama} tidak valid`);
    }

    return value;
  },
};

function validate(input, aturan) {
  const hasil = {};

  for (const [nama, rule] of Object.entries(aturan)) {
    const value = input[nama];

    if (rule.tipe === 'teks') {
      hasil[nama] = pemeriksa.teks(
        value,
        nama,
        rule.wajib !== false,
        rule.maks
      );
    } else if (rule.tipe === 'number') {
      hasil[nama] = pemeriksa.number(
        value,
        nama,
        rule.min,
        rule.max
      );
    } else if (rule.tipe === 'tanggal') {
      hasil[nama] = pemeriksa.tanggal(value, nama);
    } else if (rule.tipe === 'pilihan') {
      hasil[nama] = pemeriksa.pilihan(
        value,
        nama,
        rule.opsi
      );
    } else {
      throw new Error(`Tipe validasi tidak dikenal: ${rule.tipe}`);
    }
  }

  return hasil;
}

function parseId(value) {
  return pemeriksa.int(value, 'id');
}

module.exports = {
  pemeriksa,
  validate,
  parseId,
};
