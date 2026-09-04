// Elen Davtyan - Data Analyst Portfolio
// Project data - this is the ONLY file you'll need to edit to add,
// remove, or update projects. main.js reads from this array to render
// project cards and the detail modal automatically.
//
// To add a new project: copy one object below, edit every field, and add
// it to the array. To remove one, delete its object. No other file needs
// to change.
//
// Fields:
//   id            - unique short slug, no spaces
//   title         - project name
//   category      - "tableau" | "sql" | "python"  (controls filter + tag)
//   categoryLabel - human-readable label shown on the tag
//   shortDesc     - 1–2 sentence summary shown on the card
//   businessProblem, approach, tools[], keyAnalysis[], insights[],
//   whatLearned, skills[]  - shown in the detail modal
//   githubUrl     - GitHub link, or null if not applicable
//   tableauUrl    - Tableau Public link, or null if not applicable
//   image         - path to a screenshot, or null (falls back to a
//                   generated placeholder, see main.js)

const projectsData = [

  {
    id: "sales-customer-analytics",
    title: "Sales & Customer Analytics Dashboard",
    category: "tableau",
    categoryLabel: "Tableau",
    shortDesc: "Two linked, interactive dashboards analyzing year-over-year sales and customer performance for a retail dataset.",
    businessProblem: "Stakeholders needed a way to track sales performance and customer behavior dynamically - comparing any selected year against the previous one, rather than relying on static reports.",
    approach: "Modeled orders, customers, products, and locations into a single Tableau data source. Built parameter-driven KPI cards, monthly and weekly trend visualizations with average benchmarks, subcategory sales/profit comparisons, and a linked customer dashboard with a distribution histogram and a ranked top-10-customers view.",
    tools: ["Tableau", "Tableau Calculated Fields", "LOD Expressions", "Parameters"],
    keyAnalysis: [
      "Year-over-year KPI comparison (sales, profit, quantity) driven by a selectable year parameter",
      "Monthly trend sparklines highlighting the strongest and weakest months",
      "Subcategory-level sales & profit comparison (current vs. previous year)",
      "Weekly sales/profit trends with average reference lines",
      "Customer distribution by order count, and a top-10-customers-by-profit ranking"
    ],
    insights: [
      "The dashboard makes it possible to identify which product categories over- or under-perform year over year, and to spot which weeks/months diverge from the average.",
      "Exact figures from my own dashboard runs aren't included here - the dashboard itself is fully interactive on Tableau Public, so you can explore the live numbers directly."
    ],
    whatLearned: "How to translate business requirements into a dynamic, parameter-driven Tableau dashboard rather than a static report - including calculated fields, LOD expressions, dashboard actions, and container-based layout.",
    skills: ["Dashboard design", "Dynamic filtering & parameters", "KPI development", "Data modeling"],
    githubUrl: null,
    tableauUrl: "https://public.tableau.com/app/profile/elen.davtyan/viz/Sales_Customers_Dashboards_17874233292000/CustomersDashboard",
    image: "./assets/images/sales-customer-analytics.png"
  },

  {
    id: "hr-analytics",
    title: "HR Analytics Dashboard",
    category: "tableau",
    categoryLabel: "Tableau",
    shortDesc: "A workforce analytics summary dashboard covering headcount, demographics, and compensation.",
    businessProblem: "HR stakeholders needed a high-level and drill-down view of headcount status, workforce demographics, and compensation patterns to support workforce planning decisions.",
    approach: "Built an overview section (hired/active/terminated headcount, trends by year, department ranking, HQ vs. branch comparison, and a geographic map), a demographics section (gender split, age-vs-education heat map, headcount by age group and education level), and an income section (salary comparison by gender & education, and an age-vs-salary scatter plot by department).",
    tools: ["Tableau", "Tableau Calculated Fields", "Custom Dashboard Design"],
    keyAnalysis: [
      "Headcount overview: hired, active, and terminated employees, with year-over-year trends",
      "Department and HQ-vs-branch headcount comparison, plus a geographic map by state/city",
      "Demographic breakdowns: gender, age group, and education level",
      "Age-vs-education and education-vs-performance heat maps",
      "Salary comparison by gender and education, and an age-vs-salary scatter plot by department"
    ],
    insights: [
      "The dashboard surfaces workforce composition and compensation patterns across departments, locations, and demographic groups.",
      "Exact headcount figures and percentages from my own build aren't included here to avoid presenting invented numbers - the interactive dashboard shows the real values directly."
    ],
    whatLearned: "How to design and organize a dashboard with many visualizations (around 15 charts in one view) while keeping it usable, through careful container layout, a custom dark-theme design system, and interactive filtering.",
    skills: ["Complex multi-chart dashboard organization", "Workforce/HR analytics", "Custom visual design", "Heat maps & geographic maps"],
    githubUrl: null,
    tableauUrl: "https://public.tableau.com/app/profile/elen.davtyan/viz/HR_dashboard_17882668688100/HRSummary",
    image: "./assets/images/hr-analytics.png",
    // note: "Summary dashboard only - the employee-detail drill-down view is a planned next addition."
  },
{
id: "movie-industry-analytics",
title: "Movie Industry Analytics",
category: "tableau",
categoryLabel: "Tableau",
shortDesc: "Interactive Tableau dashboards analyzing movie financial performance, profitability, audience ratings, and industry trends across thousands of films.",
businessProblem: "Stakeholders needed a way to understand which movies perform best financially and with audiences, identify profitable and loss-making films, and explore how movie performance changes across release years.",
approach: "Modeled movie, cast, crew, and review data into a relational Tableau data source. Built an interactive Executive Overview dashboard with KPI cards, revenue and release trends, and a budget-versus-revenue analysis. Created a separate Financial Performance dashboard focused on profitability, ROI, profitable versus loss-making movies, and movie-level ROI distribution.",
tools: ["Tableau", "Tableau Calculated Fields", "Dashboard Actions", "Tableau Relationships"],
keyAnalysis: [
"Executive KPI overview covering total movies, revenue, budget, average rating, and average ROI",
"Revenue and movie release trends across years",
"Budget versus revenue analysis with popularity and audience rating context",
"Top 10 most profitable movies and top 10 movies by ROI",
"Movie profitability distribution based on ROI categories",
"Average ROI trends by release year and percentage of profitable movies"
],
insights: [
"The dashboards make it possible to compare movie performance across different years and quickly identify financially successful or underperforming films.",
"ROI analysis provides a view of financial efficiency beyond total revenue, helping distinguish high-revenue movies from movies that generated strong returns relative to their production budget.",
"Audience ratings, popularity, and financial performance can be explored together to identify patterns between commercial success and audience reception."
],
whatLearned: "How to build a multi-dashboard Tableau project from a relational dataset, create calculated financial metrics such as profit and ROI, design KPI-driven dashboards, use Tableau relationships to avoid duplicated measures across multiple tables, and translate business questions into interactive visual analysis.",
skills: ["Dashboard design", "Financial analysis", "KPI development", "Calculated fields", "Data modeling", "Interactive filtering", "Tableau relationships"],
githubUrl: null,
tableauUrl: "https://public.tableau.com/app/profile/elen.davtyan/viz/MovieIndustryAnalytics_17885422482360/FinancialPerformance?publish=yes",
image: "./assets/images/movie-industry-analytics.png"
},

  {
    id: "sql-sales-analytics",
    title: "SQL Sales Analytics",
    category: "sql",
    categoryLabel: "SQL",
    shortDesc: "Exploratory and advanced SQL analysis of a sales data warehouse, consolidated into two reusable reporting views.",
    businessProblem: "The goal was to explore a sales data warehouse and answer realistic business questions - trends, performance comparisons, and customer/product segmentation - using SQL alone, then package the logic for reuse.",
    approach: "Phase 1 (exploratory): profiled the schema and validated data quality across the customer, product, and sales tables. Phase 2 (advanced analytics): built change-over-time trend analysis, cumulative running totals and moving averages, year-over-year performance comparisons, part-to-whole category contribution analysis, and customer/product segmentation logic - consolidated into two production-style SQL views.",
    tools: ["SQL Server (T-SQL)", "CTEs", "Window Functions"],
    keyAnalysis: [
      "Change-over-time analysis of sales by year and month",
      "Cumulative analysis: running totals and moving averages via window functions",
      "Year-over-year performance comparison using LAG() and window functions",
      "Part-to-whole analysis: % revenue contribution by product category",
      "Customer segmentation (VIP / Regular / New) and product cost segmentation using CASE logic",
      "Consolidated everything into two reusable views: report_customers and report_products"
    ],
    insights: [
      "The analysis reveals sales trends and seasonality over time, which categories/customers contribute most to revenue, and how segments compare in performance.",
      "Specific numeric results from my own query runs aren't included here to avoid presenting invented figures - the full scripts are in the GitHub repository and can be run directly against the sample data warehouse."
    ],
    whatLearned: "How to move beyond basic SELECT queries and use CTEs, window functions, LAG, aggregations, and CASE-based segmentation to answer realistic business questions - and how to package that logic into reusable views.",
    skills: ["Advanced SQL", "Window functions & CTEs", "Analytical data modeling", "Business reporting logic"],
    githubUrl: "https://github.com/elendavtian/sql-sales-analytics",
    tableauUrl: null,
    image: "./assets/images/sql-sales-analytics.png"
  },
  {
    id: "hospital-analytics-sql",
    title: "SQL Hospital Analytics ",
    category: "sql",
    categoryLabel: "SQL",
    shortDesc: "End-to-end SQL analysis of hospital operations, covering patients, doctors, appointments, treatments, and billing performance.",
    businessProblem: "Hospital data is spread across multiple operational areas, making it difficult to understand patient activity, doctor workload, appointment outcomes, treatment demand, and billing performance. The goal was to use SQL to connect these data sources and turn them into actionable business insights.",
    approach: "Built a relational hospital analytics database in SQL Server using five connected tables. Validated data quality and referential integrity, performed exploratory analysis, combined datasets using multi-table joins, and applied advanced SQL techniques including CTEs, subqueries, window functions, ranking, and time-based analysis. The final analysis focused on operational and financial business questions.",
    tools: ["SQL Server (T-SQL)", "Docker", "CTEs", "Window Functions", "Git", "GitHub"],
    keyAnalysis: [
      "Data validation including duplicate checks, NULL checks, and referential integrity validation",
      "Patient, doctor, appointment, treatment, and billing analysis",
      "Multi-table analysis connecting patients, appointments, doctors, treatments, and billing",
      "Doctor workload and specialization demand analysis",
      "Appointment completion, cancellation, and no-show rate analysis",
      "Treatment volume, average cost, and total revenue analysis",
      "Patient spending and doctor billing performance analysis",
      "Advanced analysis using CTEs, subqueries, RANK(), DENSE_RANK(), ROW_NUMBER(), LAG(), and window functions",
      "Running totals and month-over-month appointment comparisons",
      "Final hospital KPI and business performance analysis"
    ],
    insights: [
      "The analysis provides a view of hospital operational performance across appointment activity, doctor workload, treatment demand, and billing.",
      "The project identifies areas such as appointment no-shows, specialization demand, treatment revenue, payment collection, patient spending, and doctor performance that can support operational decision-making.",
      "The final SQL analysis transforms raw relational data into business-oriented KPIs and performance comparisons."
    ],
    whatLearned: "How to build an end-to-end SQL analytics project from database setup and data validation through exploratory analysis, multi-table joins, advanced SQL, and business insights. I also strengthened my understanding of CTEs, subqueries, window functions, ranking, and analytical SQL patterns.",
    skills: ["Advanced SQL", "Data validation", "Data analysis", "CTEs & window functions", "Business insights", "Relational data modeling"],
    githubUrl: "https://github.com/elendavtian/hospital-analytics-sql",
    tableauUrl: null,
    image: "./assets/images/hospital-analytics-sql.png"
  },
  {
    id: "python-ecommerce-sales",
    title: "Python E-commerce Sales Analytics",
    category: "python",
    categoryLabel: "Python",
    shortDesc: "Cleaned and analyzed e-commerce transaction data with Python and Pandas to surface sales, customer, and product trends.",
    businessProblem: "Raw e-commerce transaction data (Online Retail II, UCI dataset) needed to be cleaned and analyzed to understand sales performance, customer purchasing behavior, top-performing products, and geographic performance, and to generate business recommendations.",
    approach: "Cleaned the raw transactional data - handling missing values, removing duplicates, converting date columns, and removing invalid quantities and prices - then engineered revenue and time-based features before analyzing sales trends, product performance, customer behavior, and geographic performance.",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    keyAnalysis: [
      "Data cleaning: missing values, duplicate records, invalid quantities/prices, date parsing",
      "Revenue and time-based feature engineering",
      "Sales trend analysis over time",
      "Product performance analysis",
      "Customer purchasing behavior and repeat-customer analysis",
      "Geographic performance analysis"
    ],
    insights: [
      "The analysis produces core business KPIs - Total Revenue, Total Orders, Total Customers, Total Units Sold, Average Order Value, and Repeat Customer Rate - and breaks down performance by time, product, customer, and geography.",
      "Exact KPI values from my own analysis run aren't included here to avoid presenting invented numbers - the full notebook/scripts are in the GitHub repository."
    ],
    whatLearned: "How to take raw transactional data through a full cleaning and feature-engineering pipeline in Pandas, define meaningful business KPIs, and use Python visualization libraries to investigate sales, customer, product, and geographic performance.",
    skills: ["Data cleaning (Pandas)", "Exploratory data analysis", "KPI development", "Data visualization"],
    githubUrl: "https://github.com/elendavtian/python-ecommerce-sales-analysis",
    tableauUrl: null,
    image: "./assets/images/python-ecommerce-sales.png"
  }

];