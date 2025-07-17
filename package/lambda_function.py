import json
import requests
import boto3
import os
from datetime import datetime

# Set up S3 client
s3_client = boto3.client('s3')

# Replace with your S3 bucket name
S3_BUCKET = 'weather-metar-data'

# METAR URL or API endpoint (make sure to check the actual API you're using)
METAR_URL = "https://aviationweather.gov/api/data/metar?ids=KBHM,KDHN,KHSV,KMOB,KMGM,PAMR,PANC,PABE,PACV,PASC,PADL,PAFA,PAGS,PAHO,PAJN,PAEN,PAKT,PAKN,PAKW,PADQ,PAOT,PAOM,PAPG,PASI,PADU,PABR,PAWG,PAYA,KFLG,KIWA,KPGA,KPHX,KPRC,KTUS,KNYL,KXNA,KFSM,KLIT,KTXK,KACV,KBFL,KBUR,KFAT,KLGB,KLAX,KMRY,KOAK,KONT,KSNA,KPSP,KRDD,KSMF,KSBD,KSAN,KSFO,KSJC,KSBP,KSBA,KSMX,KSTS,KSCK,KALS,KASE,KCOS,KDEN,KDRO,KEGE,KGJT,KGUC,KHDN,KMTJ,KBDL,KHVN,KILG,KDAB,KFLL,KRSW,KVPS,KGNV,KJAX,KEYW,KMLB,KMIA,KMCO,KECP,KPNS,KPGD,KSFB,KSRQ,KPIE,KTLH,KTPA,KPBI,KABY,KATL,KAGS,KBQK,KCSG,KMCN,KSAV,KVLD,PHTO,PHNL,PHOG,PHKO,PHMK,PHNY,PHLI,KBOI,KSUN,KIDA,KLWS,KPIH,KTWF,KBLV,KBMI,KCMI,KMDW,KORD,KMWA,KMLI,KPIA,KRFD,KSPI,KEVV,KFWA,KIND,KSBN,KCID,KDSM,KDBQ,KSUX,KALO,KGCK,KHYS,KMHK,KSLN,KICT,KCVG,KLEX,KSDF,KOWB,KPAH,KAEX,KBTR,KLFT,KLCH,KMLU,KMSY,KSHV,KBGR,KPWM,KPQI,KRKD,KBWI,KHGR,KSBY,KBOS,KHYA,KACK,KMVY,KORH,KAPN,KDTW,KESC,KFNT,KGRR,KCMX,KIMT,KAZO,KLAN,KSAW,KMKG,KPLN,KMBS,KCIU,KTVC,KBJI,KBRD,KDLH,KHIB,KMSP,KRST,KSTC,KGTR,KGPT,KPIB,KJAN,KMEI,KTUP,KBBG,KCOU,KTBN,KJLN,KMCI,KSTL,KSGF,KBIL,KBZN,KBTM,KGTF,KHLN,KGPI,KMSO,KWYS,KGRI,KEAR,KLNK,KLBF,KOMA,KBFF,KBVU,KEKO,KLAS,KRNO,KMHT,KPSM,KACY,KEWR,KTTN,KABQ,KHOB,KROW,KSAF,KALB,KBGM,KBUF,KELM,KITH,KJFK,KLGA,KISP,KSWF,KIAG,KOGS,KPBG,KROC,KSYR,KART,KHPN,KAVL,KCLT,KJQF,KFAY,KGSO,KPGV,KOAJ,KEWN,KRDU,KILM,KBIS,KDIK,KFAR,KGFK,KJMS,KMOT,KXWA,KCAK,KCLE,KCMH,KLCK,KDAY,KTOL,KLAW,KOKC,KSWO,KTUL,KEUG,KMFR,KOTH,KPDX,KRDM,KABE,KERI,KMDT,KLBE,KPHL,KPIT,KUNV,KAVP,KBID,KPVD,KWST,KCHS,KCAE,KFLO,KGSP,KHXD,KMYR,KABR,KPIR,KRAP,KFSD,KATY,KCHA,KTYS,KMEM,KBNA,KTRI,KABI,KAMA,KAUS,KBPT,KBRO,KCLL,KCRP,KDAL,KDFW,KDRT,KELP,KHRL,KIAH,KHOU,KGRK,KLRD,KGGG,KLBB,KMFE,KMAF,KSJT,KSAT,KTYR,KACT,KSPS,KCDC,KCNY,KOGD,KPVU,KSGU,KSLC,KBTV,KCHO,KLYH,KPHF,KORF,KRIC,KROA,KSHD,KDCA,KIAD,KBLI,KORS,KPAE,KFHR,KPSC,KPUW,KBFI,KSEA,KGEG,KALW,KEAT,KYKM,KCRW,KCKB,KHTS,KLWB,KATW,KEAU,KGRB,KLSE,KMSN,KMKE,KCWA,KRHI,KCPR,KCOD,KGCC,KJAC,KLAR,KRIW,KRKS,KSHR,PGUM,PGSN,PGWT,TJBQ,TJRV,TJCP,TJPS,TJIG,TJSJ,TJVQ,TIST,TISX&format=geojson&taf=true"

def fetch_metar_data():
    response = requests.get(METAR_URL)
    if response.status_code == 200:
        return response.json()
    else:
        raise Exception(f"Error fetching METAR data: {response.status_code}")

def save_to_s3(data, s3_key):
    try:
        # Save the METAR data to S3 bucket as JSON
        s3_client.put_object(
            Bucket=S3_BUCKET,
            Key=s3_key,
            Body=json.dumps(data),
            ContentType='application/json'
        )
        print(f"Data saved to S3 with key: {s3_key}")
    except Exception as e:
        print(f"Error saving data to S3: {e}")

def lambda_handler(event, context):
    try:
        # Fetch METAR data
        metar_data = fetch_metar_data()

        # Generate a unique key for storing in S3 based on current time
        s3_key = f"metar_data/{datetime.now().strftime('%Y-%m-%d_%H-%M-%S')}.json"

        # Save fetched METAR data to S3
        save_to_s3(metar_data, s3_key)

        return {
            'statusCode': 200,
            'body': json.dumps('METAR data fetched and saved to S3')
        }

    except Exception as e:
        return {
            'statusCode': 500,
            'body': json.dumps(f"Error: {str(e)}")
        }
