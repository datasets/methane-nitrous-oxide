Methane in the air rose at a record 17.7 parts per billion in 2021, then slowed to 4.1 ppb in 2025, its slowest rise since 2006. This dataset gives the global average of methane, monthly since July 1983, and of nitrous oxide, monthly since 2001, with annual means and how much each gas rose in each year, from NOAA's global air sampling network. Methane and nitrous oxide are the second and third largest contributors to human-caused warming, after carbon dioxide ([co2-ppm](https://datahub.io/core/co2-ppm)).

## What stands out

- **Methane's surge has eased.** Methane rose by about 15 ppb a year in 2020-2022, the fastest since records began in 1984, and 2021 was the record. By 2025 the yearly rise was down to about 4 ppb.
- **It is still rising.** The global average was 1,936 ppb in 2025, 18% more than in 1984 (1,645 ppb). It stalled once before: from 2000 to 2006 it barely moved, then the rise resumed in 2007.
- **Nitrous oxide keeps rising, and faster.** It went from 316 ppb in 2001 to 339 ppb in 2025 (up 7%). Its yearly rise averaged about 0.8 ppb in 2001-2010 and about 1.1 ppb in 2016-2025, with the highest in 2020 (1.3 ppb).

## Data

- `data/annual.csv`: one row per year: annual mean methane (from 1984) and nitrous oxide (from 2001) and the increase in each during the year, with its uncertainty.
- `data/methane-monthly.csv`: global monthly mean methane from July 1983, with its uncertainty and the deseasonalised trend.
- `data/nitrous-oxide-monthly.csv`: the same for nitrous oxide from January 2001.

Values are mole fractions in dry air in parts per billion (ppb). Methane swings by about 15 ppb over the year, peaking around November, so compare the trend column or the same month across years.

## Method

NOAA's Global Monitoring Laboratory measures air samples collected at remote sites worldwide, mostly by the sea away from local sources, and averages them over the globe (NOAA calls these globally averaged marine surface means). The yearly increase is NOAA's growth rate: the change in the deseasonalised trend from 1 January to 1 January of the next year. NOAA treats the last year as preliminary and occasionally revises earlier years after recalibration; recent monthly uncertainties are blank until NOAA computes them.

## Source and licence

NOAA Global Monitoring Laboratory, [Trends in Atmospheric Methane](https://gml.noaa.gov/ccgg/trends_ch4/) and [Trends in Atmospheric Nitrous Oxide](https://gml.noaa.gov/ccgg/trends_n2o/) (Lan, X., K.W. Thoning and E.J. Dlugokencky), global monthly means, annual means and annual growth rates, files `ch4_mm_gl.csv`, `ch4_annmean_gl.csv`, `ch4_gr_gl.csv` and the `n2o` equivalents at `https://gml.noaa.gov/webdata/ccgg/trends/`. First retrieved 12 December 2026 (NOAA file creation date 16 December 2026; data to August 2026).

The data are a work of the US federal government and in the public domain (`US-PD`). NOAA asks for credit, in the files' own words: "These data are made freely available to the public and the scientific community in the belief that their wide dissemination will lead to greater understanding and new scientific insights. To ensure that GML and partner labs (INSTAAR) receive fair credit for their work please include relevant citation text in publications."

Cite as: Lan, X., Thoning, K.W. and Dlugokencky, E.J.: Trends in globally-averaged CH4, N2O, and SF6 determined from NOAA Global Monitoring Laboratory measurements. Version 2026-12. https://doi.org/10.15138/P8XG-AA10

## Upkeep

Living, updated monthly. A GitHub Action (`.github/workflows/update.yml`) re-fetches NOAA's files on the 9th of each month, rebuilds the CSVs with `scripts/build.mjs`, checks them against the published version and commits them. NOAA's raw files are kept in `archive/`.
