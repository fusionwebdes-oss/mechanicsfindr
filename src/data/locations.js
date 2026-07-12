const regions = [
  {
    name: "North West England",
    counties: [
      {
        name: "Cheshire",
        slug: "cheshire",
        towns: ["Accrington", "Altrincham", "Bebington", "Birkenhead", "Blackburn", "Blackpool", "Bolton", "Bromborough", "Bury", "Chester", "Chorley", "Clitheroe", "Congleton", "Crewe", "Ellesmere Port", "Farnworth", "Frodsham", "Horwich", "Hyde", "Knutsford", "Leigh", "Leyland", "Liverpool", "Lytham St Annes", "Macclesfield", "Maghull", "Manchester", "Middleton", "Middlewich", "Morecambe", "Nantwich", "Neston", "Northwich", "Oldham", "Ormskirk", "Preston", "Radcliffe", "Rochdale", "Romiley", "Rossendale", "Royton", "Runcorn", "Sale", "Salford", "Sandbach", "Skelmersdale", "Southport", "Stalybridge", "Stockport", "Stretford", "Swinton", "Timperley", "Urmston", "Walkden", "Wallasey", "Warrington", "Westhoughton", "Widnes", "Wigan", "Wilmslow", "Winsford", "Wythenshawe", "Alsager", "Ashton-under-Lyne", "Bacup", "Cheadle", "Cheadle Hulme", "Crosby", "Darwen", "Droylsden", "Eccles", "Formby", "Great Harwood", "Heywood", "Kirkby", "Lymm", "Nelson", "Newton-le-Willows", "Padiham", "Poulton-le-Fylde", "Prescot", "Rawtenstall", "Sutton Coldfield", "Thornton-Cleveleys", "West Kirby"]
      },
      {
        name: "Cumbria",
        slug: "cumbria",
        towns: ["Carlisle", "Kendal", "Penrith", "Whitehaven", "Workington", "Barrow-in-Furness"]
      },
      {
        name: "Greater Manchester",
        slug: "greater-manchester",
        towns: ["Manchester", "Salford", "Bolton", "Bury", "Oldham", "Rochdale", "Stockport", "Wigan", "Ashton-under-Lyne", "Cheadle", "Cheadle Hulme", "Droylsden", "Eccles", "Heywood", "Hyde", "Kirkby", "Leigh", "Middleton", "Mossley", "Newton-le-Willows", "Radcliffe", "Ramsbottom", "Romiley", "Royton", "Sale", "Salford", "Stalybridge", "Stretford", "Swinton", "Urmston", "Walkden", "Westhoughton", "Wythenshawe"]
      },
      {
        name: "Lancashire",
        slug: "lancashire",
        towns: ["Lancaster", "Blackpool", "Preston", "Burnley", "Blackburn", "Accrington", "Colne", "Nelson", "Chorley", "Leyland", "Bacup", "Clitheroe", "Darwen", "Farnworth", "Great Harwood", "Lytham St Annes", "Nelson", "Ormskirk", "Padiham", "Poulton-le-Fylde", "Rawtenstall", "Rossendale"]
      },
      {
        name: "Merseyside",
        slug: "merseyside",
        towns: ["Liverpool", "St Helens", "Southport", "Wallasey", "Birkenhead", "Bebington", "Bromborough", "Crosby", "Formby", "Hoylake", "Maghull", "Neston", "New Ferry", "Prescot", "Wallasey", "West Kirby", "Bebington"]
      }
    ]
  },
  {
    name: "North East England",
    counties: [
      {
        name: "County Durham",
        slug: "county-durham",
        towns: ["Durham", "Darlington", "Hartlepool", "Stockton-on-Tees", "Bishop Auckland", "Chester-le-Street", "Consett", "Newton Aycliffe", "Barnard Castle", "Peterlee", "Billingham", "Spennymoor", "Stanley", "Seaham", "Crook", "Bishop Auckland"]
      },
      {
        name: "Northumberland",
        slug: "northumberland",
        towns: ["Morpeth", "Alnwick", "Berwick-upon-Tweed", "Hexham", "Cramlington", "Blyth", "Ashington", "Prudhoe", "Ponteland", "North Shields"]
      },
      {
        name: "Tyne and Wear",
        slug: "tyne-and-wear",
        towns: ["Newcastle upon Tyne", "Sunderland", "Gateshead", "South Shields", "Washington", "Whitley Bay", "Jarrow", "Wallsend"]
      }
    ]
  },
  {
    name: "Yorkshire and the Humber",
    counties: [
      {
        name: "East Riding of Yorkshire",
        slug: "east-riding-of-yorkshire",
        towns: ["Beverley", "Bridlington", "Goole", "Hornsea", "Pocklington", "Hessle", "Driffield", "Withernsea", "Howden"]
      },
      {
        name: "North Yorkshire",
        slug: "north-yorkshire",
        towns: ["Harrogate", "Scarborough", "Northallerton", "Skipton", "Ripon", "Whitby", "Knaresborough", "Selby", "Filey", "Malton", "Pickering", "Thirsk", "Middlesbrough", "Thornaby-on-Tees", "Yarm", "Redcar"]
      },
      {
        name: "South Yorkshire",
        slug: "south-yorkshire",
        towns: ["Sheffield", "Rotherham", "Barnsley", "Doncaster", "Wath-upon-Dearne", "Mexborough", "Dinnington", "Tickhill", "Bawtry"]
      },
      {
        name: "West Yorkshire",
        slug: "west-yorkshire",
        towns: ["Leeds", "Bradford", "Huddersfield", "Wakefield", "Halifax", "Keighley", "Batley", "Dewsbury", "Ilkley", "Pontefract", "Castleford", "Cleckheaton", "Elland", "Garforth", "Hebden Bridge", "Heckmondwike", "Holmfirth", "Mirfield", "Morley", "Ossett", "Otley", "Pudsey", "Shipley", "Sowerby Bridge", "Todmorden", "Brighouse", "Bingley", "Yeadon", "Wetherby"]
      }
    ]
  },
  {
    name: "East Midlands",
    counties: [
      {
        name: "Derbyshire",
        slug: "derbyshire",
        towns: ["Derby", "Chesterfield", "Belper", "Ilkeston", "Long Eaton", "Swadlincote", "Matlock", "Buxton", "Alfreton", "Ashby-de-la-Zouch", "Bakewell", "Bolsover", "Dronfield", "Glossop", "Heanor", "Ripley", "Shirebrook"]
      },
      {
        name: "Leicestershire",
        slug: "leicestershire",
        towns: ["Leicester", "Loughborough", "Hinckley", "Melton Mowbray", "Coalville", "Market Harborough", "Lutterworth", "Shepshed", "Ashby-de-la-Zouch", "Oadby", "Wigston", "Syston", "Wigston"]
      },
      {
        name: "Lincolnshire",
        slug: "lincolnshire",
        towns: ["Lincoln", "Grantham", "Boston", "Grimsby", "Scunthorpe", "Stamford", "Skegness", "Spalding", "Louth", "Barton-upon-Humber", "Caistor", "Gainsborough", "Immingham", "Mablethorpe", "North Hykeham", "Sleaford", "Woodhall Spa", "Cleethorpes"]
      },
      {
        name: "Northamptonshire",
        slug: "northamptonshire",
        towns: ["Northampton", "Kettering", "Corby", "Wellingborough", "Daventry", "Towcester", "Brackley", "Rushden", "Desborough", "Raunds", "Oundle"]
      },
      {
        name: "Nottinghamshire",
        slug: "nottinghamshire",
        towns: ["Nottingham", "Mansfield", "Newark-on-Trent", "Retford", "Worksop", "Arnold", "Beeston", "Eastwood", "Bingham", "Carlton", "Hucknall", "Kirkby-in-Ashfield", "Sutton-in-Ashfield", "West Bridgford"]
      },
      {
        name: "Rutland",
        slug: "rutland",
        towns: ["Oakham", "Uppingham"]
      }
    ]
  },
  {
    name: "West Midlands",
    counties: [
      {
        name: "West Midlands",
        slug: "west-midlands",
        towns: ["Birmingham", "Coventry", "Wolverhampton", "Walsall", "Sutton Coldfield", "Dudley", "Solihull", "West Bromwich", "Stourbridge", "Halesowen", "Aldridge", "Brierley Hill", "Brownhills", "Coseley", "Cradley Heath", "Erdington", "Nuneaton", "Oldbury", "Rowley Regis", "Smethwick", "Tipton", "Wednesbury", "Willenhall"]
      },
      {
        name: "Staffordshire",
        slug: "staffordshire",
        towns: ["Stoke-on-Trent", "Stafford", "Burton upon Trent", "Cannock", "Tamworth", "Newcastle-under-Lyme", "Lichfield", "Leek", "Biddulph", "Cheadle", "Kidsgrove", "Rugeley", "Stone", "Uttoxeter", "Hednesford"]
      },
      {
        name: "Warwickshire",
        slug: "warwickshire",
        towns: ["Warwick", "Leamington Spa", "Nuneaton", "Rugby", "Stratford-upon-Avon", "Kenilworth", "Atherstone", "Southam"]
      },
      {
        name: "Worcestershire",
        slug: "worcestershire",
        towns: ["Worcester", "Redditch", "Kidderminster", "Malvern", "Evesham", "Bromsgrove", "Droitwich Spa", "Pershore", "Stourport-on-Severn"]
      },
      {
        name: "Herefordshire",
        slug: "herefordshire",
        towns: ["Hereford", "Leominster", "Ross-on-Wye", "Ledbury"]
      },
      {
        name: "Shropshire",
        slug: "shropshire",
        towns: ["Shrewsbury", "Telford", "Oswestry", "Ludlow", "Market Drayton", "Whitchurch", "Newport"]
      }
    ]
  },
  {
    name: "East of England",
    counties: [
      {
        name: "Bedfordshire",
        slug: "bedfordshire",
        towns: ["Luton", "Bedford", "Dunstable", "Leighton Buzzard", "Houghton Regis", "Flitwick", "Biggleswade", "Sandy", "Ampthill", "Baldock", "Hitchin", "Letchworth", "Potters Bar"]
      },
      {
        name: "Cambridgeshire",
        slug: "cambridgeshire",
        towns: ["Cambridge", "Peterborough", "Ely", "Huntingdon", "St Ives", "St Neots", "March", "Wisbech", "Chatteris", "Ramsey", "Soham", "Yaxley", "Mildenhall"]
      },
      {
        name: "Essex",
        slug: "essex",
        towns: ["Chelmsford", "Colchester", "Southend-on-Sea", "Basildon", "Harlow", "Braintree", "Clacton-on-Sea", "Grays", "Rayleigh", "Brentwood", "Billericay", "Harwich", "Maldon", "South Woodham Ferrers", "Witham", "Thurrock", "Wickford", "Frinton-on-Sea", "Walton-on-the-Naze", "West Mersea"]
      },
      {
        name: "Hertfordshire",
        slug: "hertfordshire",
        towns: ["St Albans", "Watford", "Stevenage", "Hemel Hempstead", "Hertford", "Hatfield", "Bishop's Stortford", "Hoddesdon", "Ware", "Berkhamsted", "Borehamwood", "Broxbourne", "Cheshunt", "Chorleywood", "Hertford", "Loughton", "Potters Bar", "Rickmansworth", "Tring", "Waltham Cross", "Welwyn Garden City", "Hertford", "Hemel Hempstead"]
      },
      {
        name: "Norfolk",
        slug: "norfolk",
        towns: ["Norwich", "King's Lynn", "Great Yarmouth", "Cromer", "Sheringham", "Thetford", "Dereham", "Aylsham", "North Walsham", "Downham Market", "Fakenham", "Hunstanton", "Swaffham", "Wells-next-the-Sea", "Wymondham", "Acle"]
      },
      {
        name: "Suffolk",
        slug: "suffolk",
        towns: ["Ipswich", "Bury St Edmunds", "Lowestoft", "Felixstowe", "Sudbury", "Newmarket", "Stowmarket", "Beccles", "Brandon", "Bungay", "Diss", "Hadleigh", "Haverhill", "Kesgrave", "Leiston", "Mildenhall", "Southwold", "Woodbridge"]
      }
    ]
  },
  {
    name: "South East England",
    counties: [
      {
        name: "Berkshire",
        slug: "berkshire",
        towns: ["Reading", "Slough", "Windsor", "Maidenhead", "Bracknell", "Newbury", "Wokingham", "Woodley", "Crowthorne", "Sandhurst", "Ascot", "Henley-on-Thames", "Newbury", "Twyford", "Wallingford", "Wantage"]
      },
      {
        name: "Buckinghamshire",
        slug: "buckinghamshire",
        towns: ["Milton Keynes", "Aylesbury", "High Wycombe", "Buckingham", "Beaconsfield", "Marlow", "Princes Risborough", "Olney", "Amersham", "Bletchley", "Chesham", "Gerrards Cross", "Newport Pagnell", "Stony Stratford", "Winslow", "Fenny Stratford"]
      },
      {
        name: "East Sussex",
        slug: "east-sussex",
        towns: ["Brighton", "Eastbourne", "Lewes", "Hastings", "Crawley", "Horsham", "Worthing", "Littlehampton", "Peacehaven", "Bexhill-on-Sea", "Crowborough", "Hailsham", "Heathfield", "Newhaven", "Pevensey", "Rye", "Seaford", "Ticehurst", "Uckfield", "Wadhurst"]
      },
      {
        name: "Hampshire",
        slug: "hampshire",
        towns: ["Southampton", "Portsmouth", "Basingstoke", "Winchester", "Fareham", "Havant", "Eastleigh", "Andover", "Farnborough", "Aldershot", "Alton", "Bordon", "Fareham", "Fordingbridge", "Gosport", "Lymington", "New Milton", "Newport", "Petersfield", "Ringwood", "Romsey", "Tadley", "Waterlooville", "Yateley"]
      },
      {
        name: "Kent",
        slug: "kent",
        towns: ["Canterbury", "Maidstone", "Ashford", "Rochester", "Margate", "Ramsgate", "Dover", "Tunbridge Wells", "Folkestone", "Sittingbourne", "Broadstairs", "Chatham", "Dartford", "Deal", "Faversham", "Gillingham", "Gravesend", "Herne Bay", "New Romney", "Sevenoaks", "Sheerness", "Swanley", "Tonbridge", "Whitstable"]
      },
      {
        name: "Oxfordshire",
        slug: "oxfordshire",
        towns: ["Oxford", "Banbury", "Bicester", "Witney", "Abingdon", "Henley-on-Thames", "Thame", "Chipping Norton", "Woodstock", "Didcot", "Burford", "Carterton", "Chipping Norton", "Kidlington", "Wallingford"]
      },
      {
        name: "Surrey",
        slug: "surrey",
        towns: ["Guildford", "Woking", "Epsom", "Redhill", "Banstead", "Leatherhead", "Dorking", "Farnham", "Addlestone", "Camberley", "Caterham", "Crawley", "Egham", "Esher", "Godalming", "Horley", "Leatherhead", "Oxted", "Reigate", "Staines-upon-Thames", "Sunbury-on-Thames", "Walton-on-Thames", "Weybridge"]
      },
      {
        name: "West Sussex",
        slug: "west-sussex",
        towns: ["Chichester", "Worthing", "Crawley", "Horsham", "Bognor Regis", "Littlehampton", "Haywards Heath", "Burgess Hill", "Shoreham-by-Sea", "Midhurst", "Battle", "East Grinstead", "Selsey", "Southwick", "Steyning"]
      },
      {
        name: "Isle of Wight",
        slug: "isle-of-wight",
        towns: ["Cowes", "East Cowes", "Newport", "Ryde", "Sandown", "Shanklin", "Ventnor"]
      }
    ]
  },
  {
    name: "South West England",
    counties: [
      {
        name: "Bristol",
        slug: "bristol",
        towns: ["Bristol", "Keynsham", "Thornbury", "Clevedon", "Nailsea", "Portishead", "Yate", "Chipping Sodbury", "Bradley Stoke", "Filton"]
      },
      {
        name: "Cornwall",
        slug: "cornwall",
        towns: ["Truro", "Newquay", "Penzance", "St Austell", "Bodmin", "Falmouth", "Camborne", "Redruth", "St Ives", "Bude", "Fowey", "Hayle", "Helston", "Launceston", "Liskeard", "Lostwithiel", "Newlyn", "Padstow", "Penryn", "Saltash", "Torpoint", "Wadebridge"]
      },
      {
        name: "Devon",
        slug: "devon",
        towns: ["Exeter", "Plymouth", "Torquay", "Barnstaple", "Newton Abbot", "Paignton", "Brixham", "Exmouth", "Tiverton", "Dawlish", "Bideford", "Crediton", "Honiton", "Ilfracombe", "Ivybridge", "Kingsbridge", "Okehampton", "Salcombe", "Sidmouth", "Teignmouth", "Tavistock", "Totnes"]
      },
      {
        name: "Dorset",
        slug: "dorset",
        towns: ["Bournemouth", "Poole", "Dorchester", "Weymouth", "Christchurch", "Blandford Forum", "Sherborne", "Wimborne Minster", "Wareham", "Swanage", "Beaminster", "Bridport", "Ferndown", "Lyme Regis", "Shaftesbury", "Verwood"]
      },
      {
        name: "Gloucestershire",
        slug: "gloucestershire",
        towns: ["Gloucester", "Cheltenham", "Stroud", "Cirencester", "Tewkesbury", "Dursley", "Stow-on-the-Wold", "Tetbury", "Bishop's Cleeve", "Chipping Campden", "Coleford", "Fairford", "Lechlade", "Lydney", "Minchinhampton", "Moreton-in-Marsh", "Nailsworth", "Newent", "Northleach", "Staple Hill", "Winchcombe"]
      },
      {
        name: "Somerset",
        slug: "somerset",
        towns: ["Bath", "Taunton", "Yeovil", "Weston-super-Mare", "Bridgwater", "Frome", "Glastonbury", "Wells", "Shepton Mallet", "Burnham-on-Sea", "Chard", "Crewkerne", "Highbridge", "Keynsham", "Midsomer Norton", "Minehead", "Radstock", "Street", "Wincanton", "Yeovil"]
      },
      {
        name: "Wiltshire",
        slug: "wiltshire",
        towns: ["Swindon", "Salisbury", "Trowbridge", "Chippenham", "Marlborough", "Warminster", "Devizes", "Melksham", "Calne", "Corsham", "Amesbury", "Bradford-on-Avon", "Cricklade", "Heytesbury", "Highworth", "Malmesbury", "Market Lavington", "Pewsey", "Royal Wootton Bassett", "Tidworth", "Westbury", "Wootton Bassett"]
      }
    ]
  },
  {
    name: "Greater London",
    counties: [
      {
        name: "Greater London",
        slug: "greater-london",
        towns: ["Barking", "Barnes", "Beckenham", "Bexleyheath", "Brent Cross", "Bromley", "Buckhurst Hill", "Carshalton", "Catford", "Chislehurst", "Coulsdon", "Croydon", "Dagenham", "East Ham", "Edgware", "Eltham", "Enfield", "Erith", "Feltham", "Finchley", "Golders Green", "Greenwich", "Hackney", "Hammersmith", "Hampstead", "Hampton", "Hanwell", "Harrow", "Hayes", "Hendon", "Hornchurch", "Hounslow", "Ilford", "Isleworth", "Kensington", "Kingston upon Thames", "Lambeth", "Lewisham", "Leyton", "Mitcham", "Morden", "Northolt", "Northwood", "Orpington", "Penge", "Pinner", "Poplar", "Purley", "Richmond", "Romford", "Ruislip", "Sidcup", "South Norwood", "Southall", "Southgate", "Stanmore", "Stratford", "Surbiton", "Sutton", "Teddington", "Tolworth", "Tottenham", "Twickenham", "Upminster", "Uxbridge", "Waltham Abbey", "Walthamstow", "Welling", "Wembley", "West Drayton", "Westminster", "Whetstone", "Willesden", "Wimbledon", "Woodford Green", "London"]
      }
    ]
  }
];

const allLocations = [];
const seenSlugs = new Set();

regions.forEach(region => {
  region.counties.forEach(county => {
    allLocations.push({
      name: county.name,
      slug: county.slug,
      region: region.name,
      type: "county",
      towns: county.towns
    });
    seenSlugs.add(county.slug);
    county.towns.forEach(town => {
      let slug = town.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "");
      if (seenSlugs.has(slug)) {
        slug = slug + "-" + county.slug;
      }
      seenSlugs.add(slug);
      allLocations.push({
        name: town,
        slug: slug,
        region: region.name,
        county: county.name,
        type: "town"
      });
    });
  });
});

module.exports = { regions, allLocations };
