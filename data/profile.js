// Edit this file to update the About page. Leave a value empty to hide it.
const profile = {
  name: 'Sujyoth Karkera',
  headline: 'Data engineer and app tinkerer.',
  bio: [
    'I build data platforms for healthcare: large PySpark pipelines, lakehouses on Azure Databricks, and the semantic layers that turn claims data into numbers people can trust.',
    'I also like turning ideas into things you can pick up and use: an app for swapping books with your neighbours, lyrics for the song that is playing, a car that lets you see around corners.',
  ],
  experience: [
    {
      role: 'Lead Data Engineer',
      place: 'ZS Associates, Bengaluru',
      dates: 'Joined June 2021',
      work: [
        [
          'Payment integrity semantic layer',
          'Designed and built a semantic layer on Azure Databricks for a large US health insurer, processing over 400 GB per run. Moved Hadoop and Pandas jobs to PySpark, cut pipeline runtimes by 95%, and grew the team from just me to seven engineers.',
        ],
        [
          'Nucleus healthcare data platform',
          'Led data engineering for a lakehouse product built on Unity Catalog and Delta Lake, with a FHIR-compliant data model, no-code ingestion, and AI agents that turn KPI definitions into governed datasets. Coordinated a squad of eight engineers.',
        ],
      ],
    },
  ],
  education: [
    {
      role: 'B.Tech, Information Technology',
      place: 'NMIMS University, Mumbai',
      dates: '2017–2021',
      work: [['', 'Ranked first in Mumbai and named on the Meritorious Students List.']],
    },
  ],
  certification: 'Databricks Certified Data Engineer Professional',
  skills: [
    ['Data', 'Python, PySpark, SQL, Azure Databricks, Delta Lake, ADLS Gen2, S3, Athena, Lambda'],
    ['Pipelines', 'Databricks Workflows, Azure Data Factory, Control-M, batch and streaming ETL'],
    ['DevOps', 'Git, Jenkins, UrbanCode, Azure Monitor, Log Analytics'],
    ['Governance', 'Unity Catalog, RBAC, IAM, Key Vault'],
  ],
  links: [
    ['LinkedIn', 'https://www.linkedin.com/in/sujyoth/'],
    ['GitHub', 'https://github.com/sujyothk'],
    ['Earlier work', 'https://github.com/sujyoth'],
  ],
  email: '',
};

export default profile;
