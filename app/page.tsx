"use client";
import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Plus, Pencil, Trash2, Download, Palette, X, Phone, Printer, Search,
  Image as ImageIcon, FileText, Shuffle, MoreVertical, ChevronDown, Check,
  Settings, GripVertical, Building2,
} from 'lucide-react';

/* =========================================================================
   THEME — vibrant pastel palette. Each division gets its own identity color
   so staff can scan for their section by color before reading.
   ========================================================================= */
const PALETTE = [
  { bar: '#EF4444', soft: '#FEE2E2', ink: '#7F1D1D', name: 'แดง'   },
  { bar: '#F97316', soft: '#FFEDD5', ink: '#7C2D12', name: 'ส้ม'   },
  { bar: '#F59E0B', soft: '#FEF3C7', ink: '#78350F', name: 'เหลือง'},
  { bar: '#10B981', soft: '#D1FAE5', ink: '#064E3B', name: 'เขียว' },
  { bar: '#06B6D4', soft: '#CFFAFE', ink: '#164E63', name: 'ฟ้า'   },
  { bar: '#3B82F6', soft: '#DBEAFE', ink: '#1E3A8A', name: 'น้ำเงิน'},
  { bar: '#8B5CF6', soft: '#EDE9FE', ink: '#4C1D95', name: 'ม่วง'  },
  { bar: '#EC4899', soft: '#FCE7F3', ink: '#831843', name: 'ชมพู'  },
];

/* =========================================================================
   INITIAL DATA — extracted from the PDF. Division assignment for some
   entries is a best guess given the scrambled text extraction; use the
   edit / move controls to correct any placements.
   ========================================================================= */
const INITIAL = [
  {
    id: 'sp', name: 'สำนักปลัด อบจ.', mainPhone: '039319951', fax: '135',
    paletteIndex: 7,
    entries: [
      { id: '1', name: 'พี่ยิ้ม',            ext: '101' },
      { id: '2', name: 'พี่เผือก',           ext: '102' },
      { id: '3', name: 'พี่อุ้ย',            ext: '105' },
      { id: '4', name: 'ชมพู',               ext: '106' },
      { id: '5', name: 'ทราย',               ext: '128' },
      { id: '6', name: 'มาย',                ext: '217' },
      { id: '7', name: 'พี่นุ้ย',            ext: '218' },
      { id: '8', name: 'ต้น',                ext: '219' },
      { id: '9', name: 'พี่ยุ้ย',            ext: '220' },
      { id: '10', name: 'เบอร์กลาง',         ext: '221' },
      { id: '11', name: 'ว่าง',              ext: '222' },
      { id: '12', name: 'พี่เอ๋',            ext: '224' },
      { id: '13', name: 'พี่โรจน์',          ext: '232' },
      { id: '14', name: 'พี่เอ๋',            ext: '233' },
      { id: '15', name: 'พี่หย๊ะ, บี',       ext: '231' },
      { id: '16', name: 'พี่นุช ผอ',         ext: '310' },
      { id: '17', name: 'รองปลัด',           ext: '318' },
      { id: '18', name: 'พี่ปาหนัน',         ext: '333' },
      { id: '19', name: 'อาย หน.สรรหาฯ',     ext: ''    },
      { id: '20', name: 'พี่ต้ม',            ext: ''    },
      { id: '21', name: 'จู',                ext: ''    },
      { id: '22', name: 'พี่ส้ม',            ext: ''    },
      { id: '23', name: 'พี่เดี่ยว',         ext: ''    },
      { id: '24', name: 'พี่อ้อ',            ext: '212' },
      { id: '25', name: 'โบว์',              ext: ''    },
      { id: '26', name: 'เหมียว',            ext: ''    },
      { id: '27', name: 'แป๊ป',              ext: ''    },
      { id: '28', name: 'เพียว',             ext: ''    },
      { id: '29', name: 'บิว',               ext: ''    },
      { id: '30', name: 'อิ๋ว',              ext: ''    },
      { id: '31', name: 'ไมเคิ้ล หน.ฝ่ายส่งเสริม', ext: '' },
      { id: '32', name: 'แป๋ม',              ext: ''    },
      { id: '33', name: 'แซม',               ext: ''    },
      { id: '34', name: 'หน้าห้องชั้น 3',    ext: '315' },
    ],
  },
  {
    id: 'kk', name: 'กองคลัง', mainPhone: '039319960', fax: '235',
    paletteIndex: 1,
    entries: [
      { id: '1', name: 'ผอ คลัง',            ext: '802' },
      { id: '2', name: 'เบอร์กลาง',          ext: '235' },
      { id: '3', name: 'ห้องบุศราคัม',       ext: '230' },
      { id: '4', name: 'พี่ญา',              ext: '208' },
      { id: '5', name: 'จุ๋ม',               ext: ''    },
      { id: '6', name: 'ลูกโป่ง',            ext: ''    },
      { id: '7', name: 'แอมป์',              ext: ''    },
      { id: '8', name: 'ฝ้าย',               ext: ''    },
      { id: '9', name: 'พลอย',               ext: ''    },
      { id: '10', name: 'พี่รุจ',            ext: ''    },
      { id: '11', name: 'ฟ้า',               ext: ''    },
      { id: '12', name: 'ข้าว',              ext: ''    },
    ],
  },
  {
    id: 'kc', name: 'กองช่าง', mainPhone: '039319973', fax: '329',
    paletteIndex: 2,
    entries: [
      { id: '1', name: 'ผอ กองช่าง',         ext: '810' },
      { id: '2', name: 'เบอร์กลาง',          ext: '329' },
      { id: '3', name: 'เบอร์กลาง',          ext: '302' },
      { id: '4', name: 'พี่เล็ก',            ext: '307' },
      { id: '5', name: 'พี่ใหญ่',            ext: '308' },
      { id: '6', name: 'พี่หนึ่ง',           ext: ''    },
      { id: '7', name: 'ขลุง',               ext: '328' },
      { id: '8', name: 'อั้ม',               ext: ''    },
      { id: '9', name: 'ใหม่',               ext: ''    },
      { id: '10', name: 'พี่น้อย',           ext: ''    },
      { id: '11', name: 'พี่ส้ม',            ext: '330' },
      { id: '12', name: 'กิ๊ฟ',              ext: ''    },
      { id: '13', name: 'พี่ติ๋ง',           ext: ''    },
      { id: '14', name: 'พี่อ้อย',           ext: ''    },
      { id: '15', name: 'มัท',               ext: ''    },
      { id: '16', name: 'นิว',               ext: ''    },
    ],
  },
  {
    id: 'ks', name: 'กองสาธารณสุข', mainPhone: '039319989', fax: '111',
    paletteIndex: 3,
    entries: [
      { id: '1', name: 'เบอร์กลาง',          ext: '111' },
      { id: '2', name: 'พี่บุ๋ม',            ext: '112' },
      { id: '3', name: 'ป๊อป',               ext: '122' },
      { id: '4', name: 'พี่แอน',             ext: ''    },
      { id: '5', name: 'พี่อร',              ext: ''    },
      { id: '6', name: 'พี่กิ๊ก',            ext: ''    },
      { id: '7', name: 'ข้าว',               ext: ''    },
      { id: '8', name: 'ว่าง',               ext: '314' },
      { id: '9', name: 'สถานสงเคราะห์',      ext: '127' },
      { id: '10', name: 'ซินดี้',            ext: ''    },
      { id: '11', name: 'พี่กบ',             ext: ''    },
      { id: '12', name: 'บอม',               ext: ''    },
      { id: '13', name: 'ห้องคอนโทรล',       ext: '803' },
      { id: '14', name: 'พี่กุ้ง',           ext: ''    },
      { id: '15', name: 'พี่กุ๊กไก่',        ext: ''    },
      { id: '16', name: 'ตุล',               ext: ''    },
      { id: '17', name: 'เอ็ม',              ext: ''    },
      { id: '18', name: 'นาซี',              ext: ''    },
    ],
  },
  {
    id: 'kj', name: 'กองการเจ้าหน้าที่', mainPhone: '039319959', fax: '301',
    paletteIndex: 0,
    entries: [
      { id: '1', name: 'ฟาดา',               ext: '301' },
      { id: '2', name: 'อัญ หัวหน้า กบ',     ext: '134' },
      { id: '3', name: 'ปอย',                ext: ''    },
      { id: '4', name: 'พี่ปุ๊',             ext: ''    },
      { id: '5', name: 'มายด์',              ext: ''    },
      { id: '6', name: 'น็อต',               ext: ''    },
      { id: '7', name: 'อ้วน',               ext: ''    },
      { id: '8', name: 'เติส',               ext: ''    },
      { id: '9', name: 'เปรม',               ext: ''    },
      { id: '10', name: 'แก่น',              ext: ''    },
      { id: '11', name: 'กู๊ด',              ext: ''    },
      { id: '12', name: 'ซาหริ่ม',           ext: ''    },
      { id: '13', name: 'บอย',               ext: ''    },
      { id: '14', name: 'อ้อม',              ext: ''    },
      { id: '15', name: 'พี่แหว๋ว',          ext: ''    },
      { id: '16', name: 'สแน้ก',             ext: ''    },
      { id: '17', name: 'พีท',               ext: ''    },
      { id: '18', name: 'โชคดี',             ext: ''    },
      { id: '19', name: 'ดาว',               ext: ''    },
      { id: '20', name: 'จ่าสันต์',          ext: ''    },
      { id: '21', name: 'เปา',               ext: ''    },
      { id: '22', name: 'พี่เดียร์',         ext: ''    },
      { id: '23', name: 'พี่นะ',             ext: ''    },
      { id: '24', name: 'เอ็ม',              ext: ''    },
    ],
  },
  {
    id: 'ky', name: 'กองยุทธศาสตร์ฯ', mainPhone: '039319961', fax: '225',
    paletteIndex: 5,
    entries: [
      { id: '1', name: 'เบอร์กลาง',          ext: '225' },
      { id: '2', name: 'ห้อง server',        ext: '136' },
      { id: '3', name: 'พี่กร',              ext: ''    },
      { id: '4', name: 'พี่ฤทธิ์',           ext: ''    },
      { id: '5', name: 'พี่นาท',             ext: ''    },
      { id: '6', name: 'พี่แป๋ม',            ext: ''    },
      { id: '7', name: 'เอก',                ext: '411' },
      { id: '8', name: 'ฟาง',                ext: ''    },
      { id: '9', name: 'โฟน',                ext: ''    },
      { id: '10', name: 'ฮาม',               ext: ''    },
      { id: '11', name: 'บอม',               ext: ''    },
      { id: '12', name: 'กุ้ง',              ext: '123' },
    ],
  },
  {
    id: 'kse', name: 'กองการศึกษาฯ', mainPhone: '039319998', fax: '201',
    paletteIndex: 4,
    entries: [
      { id: '1', name: 'ก้อย',               ext: '201' },
      { id: '2', name: 'พี่เก๋',             ext: '216' },
      { id: '3', name: 'หน.ปู',              ext: '323' },
      { id: '4', name: 'ใบเฟริน',            ext: '118' },
      { id: '5', name: 'พี่สร',              ext: ''    },
      { id: '6', name: 'แก้ว',               ext: ''    },
      { id: '7', name: 'กีต้าร์',            ext: ''    },
      { id: '8', name: 'พี่แนน',             ext: ''    },
      { id: '9', name: 'ธิป',                ext: ''    },
      { id: '10', name: 'โรส',               ext: ''    },
      { id: '11', name: 'บีม',               ext: ''    },
      { id: '12', name: 'โฟร์',              ext: ''    },
      { id: '13', name: 'เดียร์',            ext: ''    },
      { id: '14', name: 'หมวย',              ext: ''    },
      { id: '15', name: 'ไกด์',              ext: ''    },
      { id: '16', name: 'แหนม',              ext: ''    },
      { id: '17', name: 'ดีน',               ext: ''    },
      { id: '18', name: 'เฟริน',             ext: ''    },
      { id: '19', name: 'บิ๊ก',              ext: ''    },
      { id: '20', name: 'ใหม่',              ext: ''    },
      { id: '21', name: 'ปุ้ย',              ext: ''    },
      { id: '22', name: 'รุ้ง',              ext: ''    },
      { id: '23', name: 'จู',                ext: ''    },
      { id: '24', name: 'ออย',               ext: ''    },
      { id: '25', name: 'แพร',               ext: ''    },
    ],
  },
  {
    id: 'ksw', name: 'กองสวัสดิการสังคม', mainPhone: '039319971', fax: '332',
    paletteIndex: 6,
    entries: [
      { id: '1', name: 'เบอร์กลาง',          ext: '332' },
      { id: '2', name: 'เบอร์กลาง',          ext: '304' },
      { id: '3', name: 'จี๊ดจ๊าด',           ext: '325' },
      { id: '4', name: 'หน.ฝ่ายส่งเสริม',    ext: ''    },
      { id: '5', name: 'อ้น',                ext: ''    },
      { id: '6', name: 'จิน',                ext: ''    },
      { id: '7', name: 'นุ๊ก',               ext: ''    },
      { id: '8', name: 'แอม',                ext: ''    },
      { id: '9', name: 'เปา',                ext: ''    },
      { id: '10', name: 'เอิน',              ext: ''    },
      { id: '11', name: 'หมิว',              ext: ''    },
      { id: '12', name: 'บอม',               ext: ''    },
    ],
  },
  {
    id: 'kp', name: 'กองพัสดุและทรัพย์สิน', mainPhone: '039319962', fax: '313',
    paletteIndex: 2,
    entries: [
      { id: '1', name: 'พี่น้อง',            ext: '313' },
      { id: '2', name: 'หมวย',               ext: '312' },
      { id: '3', name: 'พี่กิ๊ก',            ext: ''    },
      { id: '4', name: 'ข้าว',               ext: ''    },
      { id: '5', name: 'บอม',                ext: ''    },
    ],
  },
  {
    id: 'pr', name: 'ประชาสัมพันธ์', mainPhone: '039319999', fax: '100',
    paletteIndex: 7,
    entries: [
      { id: '1', name: 'ห้องประชาสัมพันธ์',  ext: '100' },
      { id: '2', name: 'เบอร์กลาง',          ext: '332' },
    ],
  },
  {
    id: 'au', name: 'หน่วยตรวจสอบภายใน', mainPhone: '039319919', fax: '302',
    paletteIndex: 0,
    entries: [
      { id: '1', name: 'เบอร์กลาง',          ext: '302' },
      { id: '2', name: 'พี่บุ๋ม',            ext: '305' },
      { id: '3', name: '',                   ext: '306' },
      { id: '4', name: '',                   ext: '311' },
      { id: '5', name: '',                   ext: '303' },
      { id: '6', name: '',                   ext: '309' },
    ],
  },
  {
    id: 'sl', name: 'สำนักงานเลขาฯ', mainPhone: '039319915', fax: '136',
    paletteIndex: 5,
    entries: [
      { id: '1', name: 'เบอร์กลาง',          ext: '136' },
      { id: '2', name: 'เจน ผอ นุช',         ext: '809' },
    ],
  },
  {
    id: 'oth', name: 'อื่นๆ', mainPhone: '', fax: '',
    paletteIndex: 3,
    entries: [
      { id: '1', name: 'ห้องใต้ดิน',         ext: '140' },
      { id: '2', name: 'ห้องบุศราคัม',       ext: '230' },
      { id: '3', name: 'ว่าง',               ext: '142' },
      { id: '4', name: 'ว่าง',               ext: '143' },
      { id: '5', name: 'ว่าง',               ext: '144' },
      { id: '6', name: 'ว่าง',               ext: '145' },
      { id: '7', name: 'ขนุน',               ext: ''    },
      { id: '8', name: 'พี่ใหม่',            ext: ''    },
      { id: '9', name: 'โตโต้',              ext: ''    },
      { id: '10', name: 'มา',                ext: ''    },
      { id: '11', name: 'อิง',               ext: ''    },
      { id: '12', name: 'อาร์ม',             ext: ''    },
      { id: '13', name: 'เกต',               ext: ''    },
      { id: '14', name: 'วิว',               ext: ''    },
      { id: '15', name: 'เวิล',              ext: ''    },
      { id: '16', name: 'ดาว',               ext: ''    },
    ],
  },
];

/* =========================================================================
   Helpers
   ========================================================================= */
const uid = () => Math.random().toString(36).slice(2, 9);

function escapeXml(s) {
  return String(s ?? '').replace(/[<>&"']/g, (c) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
  }[c]));
}

/* =========================================================================
   Main component
   ========================================================================= */
export default function PhoneDirectory() {
  const [divisions, setDivisions] = useState(() =>
    INITIAL.map((d) => ({ ...d, entries: d.entries.filter((e) => e.ext.trim()) }))
  );
  const [bgColor, setBgColor] = useState('#FFFBF5');
  const [fgColor, setFgColor] = useState('#1F2937');
  const [accentColor, setAccentColor] = useState('#EC4899');
  const [search, setSearch] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [divisionModal, setDivisionModal] = useState(null); // {mode:'add'|'edit', data?}
  const [entryModal, setEntryModal] = useState(null);       // {mode, divisionId, data?}
  const [confirmDel, setConfirmDel] = useState(null);       // {kind, ids:{divisionId, entryId?}, label}
  const [exportMenu, setExportMenu] = useState(false);

  /* ---------- Filtered view (search) ---------- */
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return divisions;
    return divisions
      .map((d) => {
        const headerHit =
          d.name.toLowerCase().includes(q) ||
          d.mainPhone.toLowerCase().includes(q) ||
          d.fax.toLowerCase().includes(q);
        const entries = d.entries.filter(
          (e) => e.name.toLowerCase().includes(q) || e.ext.toLowerCase().includes(q)
        );
        return headerHit || entries.length ? { ...d, entries: headerHit ? d.entries : entries } : null;
      })
      .filter(Boolean);
  }, [divisions, search]);

  /* ---------- Division CRUD ---------- */
  function saveDivision({ id, name, mainPhone, fax }) {
    if (id) {
      setDivisions((p) => p.map((d) => (d.id === id ? { ...d, name, mainPhone, fax } : d)));
    } else {
      setDivisions((p) => [
        ...p,
        {
          id: uid(),
          name, mainPhone, fax,
          paletteIndex: p.length % PALETTE.length,
          entries: [],
        },
      ]);
    }
    setDivisionModal(null);
  }
  function deleteDivision(id) {
    setDivisions((p) => p.filter((d) => d.id !== id));
    setConfirmDel(null);
  }
  function cyclePalette(id) {
    setDivisions((p) =>
      p.map((d) =>
        d.id === id ? { ...d, paletteIndex: (d.paletteIndex + 1) % PALETTE.length } : d
      )
    );
  }

  /* ---------- Entry CRUD ---------- */
  function saveEntry(divisionId, entry) {
    setDivisions((p) =>
      p.map((d) => {
        if (d.id !== divisionId) return d;
        if (entry.id) {
          return { ...d, entries: d.entries.map((e) => (e.id === entry.id ? entry : e)) };
        }
        return { ...d, entries: [...d.entries, { ...entry, id: uid() }] };
      })
    );
    setEntryModal(null);
  }
  function deleteEntry(divisionId, entryId) {
    setDivisions((p) =>
      p.map((d) =>
        d.id === divisionId ? { ...d, entries: d.entries.filter((e) => e.id !== entryId) } : d
      )
    );
    setConfirmDel(null);
  }

  /* ---------- SVG generation (for both SVG export + PNG conversion) ---------- */
  function buildSVG() {
    // Layout: figure out columns from window width but cap at 3 for the export
    const cols = 3;
    const cardW = 380;
    const gap = 24;
    const padding = 32;
    const titleH = 84;
    const cardHeaderH = 70;
    const rowH = 28;
    const cardPadBottom = 16;

    // Pack cards greedy into shortest column
    const colHeights = Array(cols).fill(titleH + padding);
    const placed = filtered.map((d) => {
      const h = cardHeaderH + d.entries.length * rowH + cardPadBottom;
      let c = 0;
      for (let i = 1; i < cols; i++) if (colHeights[i] < colHeights[c]) c = i;
      const x = padding + c * (cardW + gap);
      const y = colHeights[c];
      colHeights[c] += h + gap;
      return { d, x, y, h };
    });

    const totalW = padding * 2 + cols * cardW + (cols - 1) * gap;
    const totalH = Math.max(...colHeights) + padding;

    let svg = '';
    svg += `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}" font-family="'Sarabun','Noto Sans Thai',system-ui,sans-serif">`;
    svg += `<rect width="${totalW}" height="${totalH}" fill="${bgColor}"/>`;
    // Header
    svg += `<text x="${padding}" y="${padding + 36}" font-size="32" font-weight="800" fill="${fgColor}">เบอร์ภายใน อบจ.จันทบุรี</text>`;
    svg += `<text x="${padding}" y="${padding + 62}" font-size="14" fill="${fgColor}" opacity="0.6">องค์การบริหารส่วนจังหวัดจันทบุรี • อัปเดต ${new Date().toLocaleDateString('th-TH')}</text>`;

    placed.forEach(({ d, x, y, h }) => {
      const p = PALETTE[d.paletteIndex];
      // Card body
      svg += `<rect x="${x}" y="${y}" width="${cardW}" height="${h}" rx="14" fill="${p.soft}"/>`;
      // Header bar (rounded top via mask trick: draw top half then square)
      svg += `<path d="M ${x} ${y + 14} Q ${x} ${y} ${x + 14} ${y} L ${x + cardW - 14} ${y} Q ${x + cardW} ${y} ${x + cardW} ${y + 14} L ${x + cardW} ${y + cardHeaderH} L ${x} ${y + cardHeaderH} Z" fill="${p.bar}"/>`;
      // Division name + phones
      svg += `<text x="${x + 18}" y="${y + 28}" font-size="16" font-weight="800" fill="white">${escapeXml(d.name)}</text>`;
      const sub = [d.mainPhone && `โทร ${d.mainPhone}`, d.fax && `แฟกซ์ ${d.fax}`].filter(Boolean).join('  •  ');
      svg += `<text x="${x + 18}" y="${y + 52}" font-size="12" fill="white" opacity="0.92">${escapeXml(sub)}</text>`;

      // Entries
      d.entries.forEach((e, i) => {
        const ey = y + cardHeaderH + 22 + i * rowH;
        svg += `<text x="${x + 18}" y="${ey}" font-size="14" fill="${p.ink}">${escapeXml(e.name || '—')}</text>`;
        if (e.ext) {
          svg += `<rect x="${x + cardW - 70}" y="${ey - 16}" width="54" height="22" rx="6" fill="white" opacity="0.7"/>`;
          svg += `<text x="${x + cardW - 43}" y="${ey}" font-size="13" font-weight="700" fill="${p.ink}" text-anchor="middle">${escapeXml(e.ext)}</text>`;
        }
      });
    });

    svg += `</svg>`;
    return { svg, width: totalW, height: totalH };
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportSVG() {
    const { svg } = buildSVG();
    downloadBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'phone-directory.svg');
    setExportMenu(false);
  }

  function exportPNG() {
    const { svg, width, height } = buildSVG();
    const scale = 2; // crisp on retina
    const img = new Image();
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((b) => {
        if (b) downloadBlob(b, 'phone-directory.png');
        URL.revokeObjectURL(url);
      }, 'image/png');
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
    setExportMenu(false);
  }

  /* ---------- Render ---------- */
  return (
    <div
      style={{ backgroundColor: bgColor, color: fgColor }}
      className="min-h-screen transition-colors"
    >
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-30 backdrop-blur-md" style={{ backgroundColor: bgColor + 'EE' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-3 mr-auto">
            <div
              className="w-11 h-11 rounded-2xl grid place-items-center shadow-lg"
              style={{ backgroundColor: accentColor }}
            >
              <Phone className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none">
                เบอร์ภายใน อบจ.จันทบุรี
              </h1>
              <p className="text-xs sm:text-sm opacity-60 mt-1">
                {divisions.length} กอง · {divisions.reduce((n, d) => n + d.entries.length, 0)} รายชื่อ
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-64 order-3 sm:order-2">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              placeholder="ค้นหาชื่อ, เบอร์, กอง..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border-2 border-transparent bg-white/70 focus:bg-white focus:border-current focus:outline-none text-sm transition-all"
              style={{ color: fgColor }}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 order-2 sm:order-3 ml-auto sm:ml-0">
            <button
              onClick={() => setDivisionModal({ mode: 'add' })}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-md hover:shadow-lg active:scale-95 transition-all"
              style={{ backgroundColor: accentColor }}
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              <span className="hidden sm:inline">เพิ่มกอง</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setExportMenu((v) => !v)}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold bg-white/70 hover:bg-white shadow-md hover:shadow-lg active:scale-95 transition-all"
              >
                <Download className="w-4 h-4" strokeWidth={2.5} />
                <span className="hidden sm:inline">ส่งออก</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {exportMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setExportMenu(false)} />
                  <div
                    className="absolute right-0 top-full mt-2 z-20 rounded-xl shadow-xl border bg-white overflow-hidden min-w-[160px]"
                    style={{ color: '#1f2937' }}
                  >
                    <button
                      onClick={exportPNG}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 text-left"
                    >
                      <ImageIcon className="w-4 h-4" /> ส่งออก PNG
                    </button>
                    <button
                      onClick={exportSVG}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 text-left"
                    >
                      <FileText className="w-4 h-4" /> ส่งออก SVG
                    </button>
                    <button
                      onClick={() => { window.print(); setExportMenu(false); }}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 text-left"
                    >
                      <Printer className="w-4 h-4" /> พิมพ์
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => setSettingsOpen((v) => !v)}
              className="p-2 rounded-xl bg-white/70 hover:bg-white shadow-md hover:shadow-lg active:scale-95 transition-all"
              aria-label="ตั้งค่าสี"
            >
              <Palette className="w-4 h-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Color settings drawer */}
        {settingsOpen && (
          <div className="border-t border-black/5 bg-white/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-wrap items-center gap-6">
              <ColorField label="พื้นหลัง" value={bgColor} onChange={setBgColor} />
              <ColorField label="ตัวอักษร" value={fgColor} onChange={setFgColor} />
              <ColorField label="สีหลัก"   value={accentColor} onChange={setAccentColor} />
              <button
                onClick={() => { setBgColor('#FFFBF5'); setFgColor('#1F2937'); setAccentColor('#EC4899'); }}
                className="ml-auto text-xs font-semibold px-3 py-2 rounded-lg bg-white/70 hover:bg-white shadow-sm"
              >
                คืนค่าเริ่มต้น
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ===== Grid ===== */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        {filtered.length === 0 ? (
          <EmptyState
            onAdd={() => setDivisionModal({ mode: 'add' })}
            search={search}
            accentColor={accentColor}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5">
            {filtered.map((d) => (
              <DivisionCard
                key={d.id}
                division={d}
                onEdit={() => setDivisionModal({ mode: 'edit', data: d })}
                onDelete={() =>
                  setConfirmDel({
                    kind: 'division',
                    ids: { divisionId: d.id },
                    label: `กอง "${d.name}" และรายชื่อทั้งหมด ${d.entries.length} รายการ`,
                  })
                }
                onCyclePalette={() => cyclePalette(d.id)}
                onAddEntry={() => setEntryModal({ mode: 'add', divisionId: d.id })}
                onEditEntry={(e) => setEntryModal({ mode: 'edit', divisionId: d.id, data: e })}
                onDeleteEntry={(e) =>
                  setConfirmDel({
                    kind: 'entry',
                    ids: { divisionId: d.id, entryId: e.id },
                    label: `รายชื่อ "${e.name || e.ext}"`,
                  })
                }
              />
            ))}
          </div>
        )}

        <footer className="mt-10 pt-6 border-t border-black/5 text-xs opacity-60 text-center">
          องค์การบริหารส่วนจังหวัดจันทบุรี · ระบบบันทึกเบอร์โทรศัพท์ภายใน
        </footer>
      </main>

      {/* ===== Modals ===== */}
      {divisionModal && (
        <DivisionModal
          mode={divisionModal.mode}
          data={divisionModal.data}
          onSave={saveDivision}
          onClose={() => setDivisionModal(null)}
          accentColor={accentColor}
        />
      )}
      {entryModal && (
        <EntryModal
          mode={entryModal.mode}
          divisionId={entryModal.divisionId}
          data={entryModal.data}
          onSave={saveEntry}
          onClose={() => setEntryModal(null)}
          accentColor={accentColor}
        />
      )}
      {confirmDel && (
        <ConfirmModal
          label={confirmDel.label}
          onConfirm={() => {
            if (confirmDel.kind === 'division') deleteDivision(confirmDel.ids.divisionId);
            else deleteEntry(confirmDel.ids.divisionId, confirmDel.ids.entryId);
          }}
          onClose={() => setConfirmDel(null)}
        />
      )}
    </div>
  );
}

/* =========================================================================
   Subcomponents
   ========================================================================= */

function ColorField({ label, value, onChange }) {
  return (
    <label className="flex items-center gap-3 text-sm">
      <span className="font-medium">{label}</span>
      <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-white border border-gray-200">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border-0"
          style={{ background: 'none' }}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-20 text-xs font-mono bg-transparent focus:outline-none"
          style={{ color: '#1f2937' }}
        />
      </div>
    </label>
  );
}

function DivisionCard({
  division, onEdit, onDelete, onCyclePalette,
  onAddEntry, onEditEntry, onDeleteEntry,
}) {
  const p = PALETTE[division.paletteIndex];
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <article
      className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow flex flex-col"
      style={{ backgroundColor: p.soft }}
    >
      {/* Header bar */}
      <div
        className="px-4 py-3 flex items-start gap-2"
        style={{ backgroundColor: p.bar, color: 'white' }}
      >
        <div className="flex-1 min-w-0">
          <h2 className="font-extrabold text-base leading-tight truncate">{division.name}</h2>
          <p className="text-xs opacity-90 mt-1">
            {division.mainPhone && <span>โทร {division.mainPhone}</span>}
            {division.mainPhone && division.fax && <span className="mx-1.5 opacity-60">•</span>}
            {division.fax && <span>แฟกซ์ {division.fax}</span>}
          </p>
        </div>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="p-1.5 -mr-1 rounded-lg hover:bg-white/20 active:scale-95 transition-all"
            aria-label="ตัวเลือก"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div
                className="absolute right-0 top-full mt-1 z-20 rounded-xl shadow-xl bg-white overflow-hidden min-w-[160px]"
                style={{ color: '#1f2937' }}
              >
                <button
                  onClick={() => { onEdit(); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-gray-50 text-left"
                >
                  <Pencil className="w-3.5 h-3.5" /> แก้ไขข้อมูลกอง
                </button>
                <button
                  onClick={() => { onCyclePalette(); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-gray-50 text-left"
                >
                  <Shuffle className="w-3.5 h-3.5" /> เปลี่ยนสีกอง
                </button>
                <button
                  onClick={() => { onDelete(); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-red-50 text-left text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" /> ลบกอง
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Entries */}
      <ul className="flex-1 px-2 py-2" style={{ color: p.ink }}>
        {division.entries.length === 0 && (
          <li className="text-center py-6 text-sm opacity-50">ยังไม่มีรายชื่อ</li>
        )}
        {division.entries.map((e) => (
          <li
            key={e.id}
            className="group flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/50 transition-colors"
          >
            <span className="flex-1 text-sm truncate">{e.name || <em className="opacity-50">ไม่มีชื่อ</em>}</span>
            {e.ext && (
              <span
                className="font-mono font-bold text-sm tabular-nums px-2 py-0.5 rounded-md bg-white/70 shadow-sm"
              >
                {e.ext}
              </span>
            )}
            <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEditEntry(e)}
                className="p-1 rounded hover:bg-white"
                aria-label="แก้ไข"
              >
                <Pencil className="w-3 h-3" />
              </button>
              <button
                onClick={() => onDeleteEntry(e)}
                className="p-1 rounded hover:bg-white text-red-600"
                aria-label="ลบ"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Add entry */}
      <button
        onClick={onAddEntry}
        className="m-2 mt-1 px-3 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 bg-white/60 hover:bg-white transition-colors"
        style={{ color: p.ink }}
      >
        <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
        เพิ่มรายชื่อ
      </button>
    </article>
  );
}

function EmptyState({ onAdd, search, accentColor }) {
  return (
    <div className="text-center py-20">
      <div
        className="w-16 h-16 rounded-2xl mx-auto mb-4 grid place-items-center"
        style={{ backgroundColor: accentColor + '20', color: accentColor }}
      >
        <Building2 className="w-8 h-8" strokeWidth={2} />
      </div>
      <h3 className="text-lg font-bold mb-1">
        {search ? 'ไม่พบรายการที่ค้นหา' : 'ยังไม่มีกองในระบบ'}
      </h3>
      <p className="text-sm opacity-60 mb-4">
        {search ? `ลองค้นหาด้วยคำอื่น` : 'เริ่มต้นโดยการเพิ่มกองแรก'}
      </p>
      {!search && (
        <button
          onClick={onAdd}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-md"
          style={{ backgroundColor: accentColor }}
        >
          เพิ่มกอง
        </button>
      )}
    </div>
  );
}

/* ---------- Modal shell ---------- */
function ModalShell({ title, onClose, children, accentColor }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div
        className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden"
        style={{ color: '#1f2937' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-4 flex items-center justify-between text-white"
          style={{ backgroundColor: accentColor }}
        >
          <h3 className="font-bold">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/20">
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function DivisionModal({ mode, data, onSave, onClose, accentColor }) {
  const [form, setForm] = useState({
    id: data?.id || '',
    name: data?.name || '',
    mainPhone: data?.mainPhone || '',
    fax: data?.fax || '',
  });

  function submit() {
    if (!form.name.trim()) return;
    onSave(form);
  }

  return (
    <ModalShell title={mode === 'add' ? 'เพิ่มกองใหม่' : 'แก้ไขข้อมูลกอง'} onClose={onClose} accentColor={accentColor}>
      <div className="p-5 space-y-3">
        <Field label="ชื่อกอง *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="เช่น กองคลัง" autoFocus />
        <Field label="โทรศัพท์หลัก" value={form.mainPhone} onChange={(v) => setForm({ ...form, mainPhone: v })} placeholder="เช่น 039319951" />
        <Field label="แฟกซ์ / เบอร์ภายใน" value={form.fax} onChange={(v) => setForm({ ...form, fax: v })} placeholder="เช่น 135" />
      </div>
      <div className="px-5 py-3 bg-gray-50 flex gap-2 justify-end">
        <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200">ยกเลิก</button>
        <button
          onClick={submit}
          disabled={!form.name.trim()}
          className="px-4 py-2 rounded-lg text-sm font-semibold text-white shadow disabled:opacity-50"
          style={{ backgroundColor: accentColor }}
        >
          บันทึก
        </button>
      </div>
    </ModalShell>
  );
}

function EntryModal({ mode, divisionId, data, onSave, onClose, accentColor }) {
  const [form, setForm] = useState({
    id: data?.id || '',
    name: data?.name || '',
    ext: data?.ext || '',
  });

  function submit() {
    if (!form.ext.trim()) return;
    onSave(divisionId, form);
  }

  return (
    <ModalShell title={mode === 'add' ? 'เพิ่มรายชื่อ' : 'แก้ไขรายชื่อ'} onClose={onClose} accentColor={accentColor}>
      <div className="p-5 space-y-3">
        <Field label="ชื่อ" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="เช่น พี่ยิ้ม" />
        <Field label="เบอร์ภายใน *" value={form.ext} onChange={(v) => setForm({ ...form, ext: v })} placeholder="เช่น 101" autoFocus />
      </div>
      <div className="px-5 py-3 bg-gray-50 flex gap-2 justify-end">
        <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200">ยกเลิก</button>
        <button
          onClick={submit}
          disabled={!form.ext.trim()}
          className="px-4 py-2 rounded-lg text-sm font-semibold text-white shadow disabled:opacity-50"
          style={{ backgroundColor: accentColor }}
        >
          บันทึก
        </button>
      </div>
    </ModalShell>
  );
}

function ConfirmModal({ label, onConfirm, onClose }) {
  return (
    <ModalShell title="ยืนยันการลบ" onClose={onClose} accentColor="#DC2626">
      <div className="p-5">
        <p className="text-sm">
          ต้องการลบ <span className="font-semibold">{label}</span> ใช่หรือไม่?
          การลบไม่สามารถย้อนกลับได้
        </p>
      </div>
      <div className="px-5 py-3 bg-gray-50 flex gap-2 justify-end">
        <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200">ยกเลิก</button>
        <button
          onClick={onConfirm}
          className="px-4 py-2 rounded-lg text-sm font-semibold text-white shadow bg-red-600 hover:bg-red-700"
        >
          ลบ
        </button>
      </div>
    </ModalShell>
  );
}

function Field({ label, value, onChange, placeholder, autoFocus }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-gray-600 mb-1 block">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-gray-900 focus:outline-none text-sm"
      />
    </label>
  );
}
