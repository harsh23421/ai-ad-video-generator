import axios from "axios";
export async function POST(req) {
    const result=await axios.get('https://openapi.akool.com/api/open/v3/avatar/list',
    {
        headers:{
            Authorization:`Bearer ${process.env.AKOOL_API}`
        }
    }
    )
    return NextResponse.json(result.data?.data)
}