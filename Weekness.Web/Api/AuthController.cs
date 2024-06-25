namespace Weekness.Web.Api;

[ApiController]
public class AuthController(Cryptor cryptor, IOptions<WeeknessOptions> options) : ControllerBase
{
    [HttpPost("api/auth")]
    public ActionResult SignIn(AuthRequestBody body)
    {
        if (body.Password != options.Value.Password) return BadRequest();
        var token = cryptor.Encrypt(body.Password);
        return Ok(new AuthResponseBody{ Token = token });
    }

}

public class AuthRequestBody
{
    public required string Password { get; set; }
}

public class AuthResponseBody
{
    public required string Token { get; set; }
}