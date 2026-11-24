## Verify the laptop first

Starting specifications are assumptions, not detected hardware. Confirm the precise variant and service manual before ordering upgrades. Run the following in Windows PowerShell before wiping the laptop for Ubuntu, and update the inventory below. Do not share serial numbers or battery reports publicly.

```powershell
Get-CimInstance Win32_Processor | Select-Object Name
Get-CimInstance Win32_ComputerSystem | Select-Object TotalPhysicalMemory
Get-PhysicalDisk
Get-CimInstance Win32_PhysicalMemory
powercfg /batteryreport
```

The battery report is Windows-only, so generate and save it (somewhere other than this laptop) before the wipe. After installing Ubuntu, the same checks are available from a terminal:

```bash
lscpu | grep 'Model name'
free -h
lsblk -d -o NAME,SIZE,MODEL,ROTA
sudo dmidecode -t memory
upower -i $(upower -e | grep -i BAT)
```

## Recommended Hardware Targets

| Component        | Minimum         | Recommended      | Ideal Expansion          |
| ---------------- | --------------- | ---------------- | ------------------------ |
| CPU              | 4-core Intel i5 | 4–6+ cores       | Modern efficient CPU     |
| RAM              | 8 GB            | 16 GB            | 32 GB or more            |
| Internal SSD     | 256 GB          | 1 TB             | 2 TB                     |
| External storage | 2 TB            | 4 TB             | 8 TB+                    |
| Networking       | Wi-Fi           | Gigabit Ethernet | 2.5 GbE                  |
| GPU              | Integrated      | Integrated       | Dedicated only if needed |

Verify model-specific upgrade compatibility before purchasing RAM or SSDs.

## Upgrade Priority

1. Inspect battery and confirm hardware condition.
2. Upgrade RAM to 16 GB if supported.
3. Upgrade internal SSD to 1 TB if needed.
4. Add external data storage.
5. Add independent backup storage.
6. Add power protection.
7. Consider a second server only when necessary.

## Capacity Planning

| Workload                  | 8 GB                      | 16 GB      | 32 GB           |
| ------------------------- | ------------------------- | ---------- | --------------- |
| Claude Code and Codex     | Good                      | Good       | Excellent       |
| Lightweight websites      | Good                      | Good       | Excellent       |
| PostgreSQL and Redis      | Tight with other services | Good       | Excellent       |
| Multiple Spring Boot APIs | Limited                   | Manageable | Good            |
| Personal cloud            | Possible                  | Good       | Excellent       |
| Docker containers         | Limited                   | Good       | Excellent       |
| Parallel coding agents    | Limited                   | Manageable | Good            |
| Android builds            | Limited                   | Variable   | Preferred       |
| Local AI models           | Limited                   | Limited    | Model-dependent |

These capacity estimates are qualitative, not guaranteed benchmarks.
