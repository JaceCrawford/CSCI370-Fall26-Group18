// Preset queries for each table page.
//   id:    short name used in the URL (?q=failed); lowercase, hyphens, unique per page
//   label: text shown in the dropdown
// 	 input(optional): takes in a label and place holder in {}, allows the user to add input for the query
//   sql:   any SELECT. No semicolon needed. Paging and header sorting are added automatically.
// 	 chart(optional): Takes in type, title, sql, all within {}. 


export const queries = {
	inspections: [
		{
			id: 'all',
			label: 'All inspections',
			sql: `SELECT * FROM inspections ORDER BY inspection_id`
		},
		{
			id: 'failed',
			label: 'Failed inspections, newest first',
			sql: `SELECT inspection_id, license_number, dba_name, facility_type, risk,
       inspection_date, inspection_type, results, violations
FROM inspections
WHERE results = 'Fail'
ORDER BY inspection_date DESC`
		},
		{
			id: 'failed-restaurants-corps',
			label: 'Failed restaurant inspections with their corporation',
			sql: `SELECT b.legal_name, b.doing_business_as, b.address,
       i.license_number, i.inspection_date, i.results
FROM inspections AS i
JOIN licenses AS l ON l.license_number = i.license_number
JOIN business AS b ON b.business_id = l.business_id
WHERE i.facility_type = 'Restaurant' AND i.results = 'Fail'
ORDER BY i.inspection_date DESC`
		},
		{
			id: 'fail-rate-by-facility',
			label: 'Fail rate by facility type',
			sql: `SELECT facility_type,
       count(*) AS inspections,
       count(*) FILTER (WHERE results = 'Fail') AS fails,
       round(100.0 * count(*) FILTER (WHERE results = 'Fail') / count(*), 1) AS fail_pct
FROM inspections
GROUP BY facility_type
HAVING count(*) >= 100
ORDER BY fail_pct DESC`
		},
    {
	id: 'business-history',
	label: 'Inspection history of a business',
	input: { label: 'Business name', placeholder: 'e.g. STARBUCKS' },
	sql: `SELECT i.dba_name, b.address, b.zip_code, i.license_number, i.facility_type,
       i.inspection_date, i.inspection_type, i.results, i.violations
FROM inspections AS i
LEFT JOIN licenses AS l ON l.license_number = i.license_number
LEFT JOIN business AS b ON b.business_id = l.business_id
WHERE i.dba_name ILIKE '%' || $1 || '%'
ORDER BY i.dba_name, inspection_date DESC`,
	chart: {
		type: 'pie',
		title: 'Passes vs Fails',
		sql: `SELECT CASE
		WHEN results LIKE 'Pass%' THEN 'Pass'
		WHEN results = 'Fail' THEN 'Fail'
		ELSE 'Other'
		END AS label,
		count(*)::int AS value
		FROM inspections
		WHERE dba_name ILIKE '%' || $1 || '%'
		GROUP BY label
		ORDER BY value DESC`
	}
},
{
	id: 'license-history',
	label: 'Inspection history of a license number',
	input: { label: 'License number', placeholder: 'e.g. 1574001' },
	sql: `SELECT i.dba_name, b.address, b.zip_code, i.license_number, i.facility_type,
       i.inspection_date, i.inspection_type, i.results, i.violations
FROM inspections AS i
LEFT JOIN licenses AS l ON l.license_number = i.license_number
LEFT JOIN business AS b ON b.business_id = l.business_id
WHERE i.license_number = $1
ORDER BY i.inspection_date DESC`,
	chart: {
		type: 'bar',
		title: 'Failed inspections per year',
		sql: `SELECT EXTRACT(YEAR FROM inspection_date)::int::text AS label,
		count(*)::int AS value
		FROM inspections
		WHERE license_number = $1 AND results = 'Fail'
		GROUP BY label
		ORDER BY label`
	}
}
	],

	owners: [
		{
			id: 'all',
			label: 'All owners',
			sql: `SELECT * FROM owners ORDER BY account_number`
		},
		{
			id: 'title-counts',
			label: 'How common each owner title is',
			sql: `SELECT owner_title, count(*) AS owners
FROM owners
GROUP BY owner_title
ORDER BY owners DESC`
		},
		{
			id: 'owner-fails',
			label: 'Owners whose businesses failed inspections (since 2024)',
			sql: `SELECT o.account_number, o.legal_name, o.owner_first_name, o.owner_last_name,
       count(DISTINCT i.license_number) AS locations_failed,
       count(*) AS failed_inspections
FROM owners AS o
JOIN business AS b ON b.account_number = o.account_number
JOIN licenses AS l ON l.business_id = b.business_id
JOIN inspections AS i ON i.license_number = l.license_number
WHERE i.results = 'Fail' AND i.inspection_date >= '2024-01-01'
GROUP BY o.account_number, o.legal_name, o.owner_first_name, o.owner_last_name
ORDER BY failed_inspections DESC`
		}
	],

	business: [
		{
			id: 'all',
			label: 'All businesses',
			sql: `SELECT * FROM business ORDER BY business_id`
		},
		{
			id: 'most-dbas',
			label: 'Corporations with the most businesses',
			sql: `SELECT account_number, legal_name,
       count(DISTINCT doing_business_as) AS businesses
FROM business
GROUP BY account_number, legal_name
HAVING count(DISTINCT doing_business_as) >= 10
ORDER BY businesses DESC`
		},
		{
			id: 'corps-failed-restaurants',
			label: 'Corporations whose restaurants failed (since 2024)',
			sql: `SELECT b.account_number, b.legal_name,
       count(DISTINCT i.license_number) AS restaurants_failed,
       count(*) AS failed_inspections,
       max(i.inspection_date) AS latest_fail
FROM inspections AS i
JOIN licenses AS l ON l.license_number = i.license_number
JOIN business AS b ON b.business_id = l.business_id
WHERE i.results = 'Fail'
  AND i.facility_type = 'Restaurant'
  AND i.inspection_date >= '2024-01-01'
GROUP BY b.account_number, b.legal_name
HAVING count(DISTINCT i.license_number) >= 2
ORDER BY restaurants_failed DESC`
		},
		{
	id: 'corp-latest-results',
	label: "Corporation report: each location's latest result",
	input: { label: 'Legal name', placeholder: 'e.g. STARBUCKS' },
	sql: `SELECT DISTINCT ON (l.license_number)
       b.legal_name, b.doing_business_as, b.address, l.license_number,
       i.inspection_date AS latest_inspection, i.results AS latest_result
FROM business AS b
JOIN licenses AS l ON l.business_id = b.business_id
JOIN inspections AS i ON i.license_number = l.license_number
WHERE b.legal_name ILIKE '%' || $1 || '%'
ORDER BY l.license_number, i.inspection_date DESC`,
	chart: {
		type: 'pie',
		title: 'Latest result at each location',
		sql: `WITH latest AS (
  SELECT DISTINCT ON (l.license_number) i.results
  FROM business AS b
  JOIN licenses AS l ON l.business_id = b.business_id
  JOIN inspections AS i ON i.license_number = l.license_number
  WHERE b.legal_name ILIKE '%' || $1 || '%'
  ORDER BY l.license_number, i.inspection_date DESC
)
SELECT results AS label, count(*)::int AS value
FROM latest
GROUP BY results
ORDER BY value DESC`
	}
},
	],

	licenses: [
		{
			id: 'all',
			label: 'All licenses',
			sql: `SELECT * FROM licenses ORDER BY license_id`
		},
		{
			id: 'revoked',
			label: 'Revoked licenses',
			sql: `SELECT * FROM licenses WHERE license_status = 'REV' ORDER BY status_change_date DESC`
		},
		{
			id: 'type-counts',
			label: 'Most common license types',
			sql: `SELECT license_description, count(*) AS licenses
FROM licenses
GROUP BY license_description
ORDER BY licenses DESC`
		},
		{
			id: 'never-inspected',
			label: 'Active food licenses never inspected',
			sql: `SELECT l.license_number, b.doing_business_as, b.address, b.zip_code, l.license_term_start
FROM licenses AS l
JOIN business AS b ON b.business_id = l.business_id
WHERE l.license_description = 'Retail Food Establishment'
  AND l.license_status = 'AAI'
  AND NOT EXISTS (SELECT 1 FROM inspections AS i WHERE i.license_number = l.license_number)
ORDER BY l.license_term_start DESC`
		}
	]
};