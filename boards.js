export const GROUPS = [
  {
    "label": "MARKETS",
    "boards": [
      {
        "slug": "stocks",
        "name": "Stocks",
        "description": "Discuss stocks, company results, funds and options."
      },
      {
        "slug": "markets",
        "name": "Markets",
        "description": "Discuss the economy, interest rates and bonds."
      },
      {
        "slug": "crypto",
        "name": "Crypto",
        "description": "Discuss cryptocurrency and tokens."
      },
      {
        "slug": "forex",
        "name": "Forex",
        "description": "Discuss currencies and exchange rates."
      },
      {
        "slug": "research",
        "name": "Research",
        "description": "Share research and discuss investments."
      }
    ]
  },
  {
    "label": "BUSINESS & TECHNOLOGY",
    "boards": [
      {
        "slug": "business",
        "name": "Business",
        "description": "Discuss businesses, jobs, banking and startups."
      },
      {
        "slug": "tech",
        "name": "Technology",
        "description": "Discuss software, AI, chips and other technology."
      },
      {
        "slug": "deals",
        "name": "Deals",
        "description": "Discuss business deals, fundraising and services."
      }
    ]
  },
  {
    "label": "REGIONS",
    "boards": [
      {
        "slug": "north-america",
        "name": "US & Canada",
        "description": "Discuss markets and business in the US and Canada."
      },
      {
        "slug": "international",
        "name": "International",
        "description": "Discuss markets and business in other countries."
      }
    ]
  }
];
export const BOARDS = GROUPS.flatMap(group => group.boards);
export const BOARD_ALIASES = {
  "penny": "stocks",
  "ipo": "stocks",
  "earnings": "stocks",
  "options": "stocks",
  "funds": "stocks",
  "bonds": "markets",
  "macro": "markets",
  "ai": "tech",
  "fintech": "tech",
  "cyber": "tech",
  "semis": "tech",
  "quantum": "tech",
  "cloud": "tech",
  "data": "tech",
  "defense": "tech",
  "robotics": "tech",
  "jobs": "business",
  "startups": "business",
  "biz": "business",
  "banking": "business",
  "realestate": "business",
  "market": "deals",
  "vc": "deals",
  "ma": "deals",
  "capital": "deals",
  "contracts": "deals",
  "sf": "north-america",
  "oak": "north-america",
  "sj": "north-america",
  "pen": "north-america",
  "wallstreet": "north-america",
  "midtown": "north-america",
  "jersey": "north-america",
  "loop": "north-america",
  "boston": "north-america",
  "brickell": "north-america",
  "dallas": "north-america",
  "charlotte": "north-america",
  "century": "north-america",
  "atl": "north-america",
  "dc": "north-america",
  "toronto": "north-america",
  "london": "international",
  "canary": "international",
  "frankfurt": "international",
  "sg": "international",
  "hk": "international",
  "dubai": "international"
};
