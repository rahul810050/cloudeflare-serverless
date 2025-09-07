

const main: ExportedHandler<Env> = {
	fetch(request, env, ctx): Response {
		if(request.method === "POST"){
			if(request.url.endsWith("/user")){
				return Response.json("hello this is a post request to /user");
			} else {
				return Response.json("this is a post request to not /user");
			}
		} else {
			return Response.json("this is a get endpoint");
		}
	},
};

export default main;