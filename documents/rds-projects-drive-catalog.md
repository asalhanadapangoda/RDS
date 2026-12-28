# RDS Project — Google Drive Media Catalog

**Source Folder:** [RDS Project (Google Drive)](https://drive.google.com/drive/folders/1gBBFtuzD-XwETPdZFf8HYYW8rmqp_Htt)  
**Root Folder ID:** `1gBBFtuzD-XwETPdZFf8HYYW8rmqp_Htt`  
**Structured JSON Index:** `data/rds-projects-drive.json`  
**Totals:** 11 projects (8 Completed, 3 Ongoing) · 71 images (`.jpeg`) · 8 videos (`.mp4`)

---

## Completed Projects (`1l0iFhkbZes4Vt-IjtTZjVsz5I0Dxre0f`)

| Project | Slug | Drive Folder Name | Images | Videos | Google Drive Link |
| --- | --- | --- | ---: | ---: | --- |
| B 02 Ranna | `b-02-ranna` | B 02 Ranna | 6 | 0 | [Open Folder](https://drive.google.com/drive/folders/1exR4RJ3v0OZPIwbY60ZlYILB5i0DSFzi) |
| B 34 Ranna | `b-34-ranna` | B 34 Ranna | 4 | 1 | [Open Folder](https://drive.google.com/drive/folders/1a1NI65GyEVL0t4v57XT06hucjPz-Pc2W) |
| B 35 Ranna | `b-35-ranna` | B 35 Ranna | 5 | 0 | [Open Folder](https://drive.google.com/drive/folders/1zY6UBnMFMKz09ooh_QH-VANbQOA7yqvL) |
| Elakanda Warehouse | `elakanda-warehouse` | Elakanda Warehouse | 6 | 0 | [Open Folder](https://drive.google.com/drive/folders/1uSame2BSVz9jSE-2FcPWv0XXrFMthWQK) |
| Elakanda Warehouse 02 | `elakanda-warehouse-02` | Elakanda Warehouse 02 | 2 | 0 | [Open Folder](https://drive.google.com/drive/folders/1Qa2f2diwR6ufys3dZm2IVprDw2W58r2j) |
| Laksala | `laksala` | Laksala | 6 | 0 | [Open Folder](https://drive.google.com/drive/folders/1RdX5uYF2MpvYJmkaP0fx5U2qBZ2XIRyJ) |
| Pattipola | `pattipola` | Pattipola | 10 | 0 | [Open Folder](https://drive.google.com/drive/folders/1UXUcBSbL8RFzC5Hm_G8UkjdKaX67QHKg) |
| Wattala Hunupitiya | `wattala-hunupitiya` | Wattala Hunupitiya | 8 | 7 | [Open Folder](https://drive.google.com/drive/folders/1FJtWi9G-FWpaaOUJow_vdY2TLOgbt3Hn) |

---

## Ongoing Projects (`1KjrqgcBaPitCkTlsf6vIt3j9L-Papjkm`)

| Project | Slug | Drive Folder Name | Images | Videos | Google Drive Link |
| --- | --- | --- | ---: | ---: | --- |
| Amagi Hotel Tangalle | `amagi-hotel-tangalle` | Amagi Hotel Tanglle | 10 | 0 | [Open Folder](https://drive.google.com/drive/folders/1WB7-BatgFgZCKTSGIYxdYU6QjYW_HW_M) |
| Colombo Hotel Project | `colombo-hotel-project` | Colombo Hotel Project | 6 | 0 | [Open Folder](https://drive.google.com/drive/folders/1-qeuUCo9gWHgy_UI2vmQSHv2spTYEIyl) |
| Magna Wealth Nugegoda | `magna-wealth-nugegoda` | Magna Welth Nugegoda | 8 | 0 | [Open Folder](https://drive.google.com/drive/folders/1QP2j_vH7yJSAMIqIyqYBPZSUSYX9SjRK) |

---

## How to Fetch Assets

Every individual file ID, MIME type, byte size, and URL is indexed in `data/rds-projects-drive.json`.

```bash
# Download a single file by ID
gdrive readonly download <fileId> --out <local-output-path>
```

**Engineering Rules Reminder:**
- Optimize images to WebP/AVIF with descriptive SEO filenames and explicit `width`/`height` before serving in `apps/web`.
- Never store large media binaries directly inside MongoDB documents; use object storage or managed media URLs.
