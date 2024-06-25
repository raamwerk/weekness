using System.Diagnostics.CodeAnalysis;
using System.Security.Cryptography;
using System.Text;

namespace Weekness.Web.Helpers;

public class Cryptor(IOptions<WeeknessOptions> options)
{
    public string Encrypt(string plainText)
    {
        using var aes = Aes.Create();
        aes.Key = Encoding.UTF8.GetBytes(options.Value.Key);
        aes.IV = Encoding.UTF8.GetBytes(options.Value.IV);

        var encryptor = aes.CreateEncryptor(aes.Key, aes.IV);

        using var ms = new MemoryStream();
        using var cs = new CryptoStream(ms, encryptor, CryptoStreamMode.Write);
        using (var sw = new StreamWriter(cs))
        {
            sw.Write(plainText);
        }

        return Convert.ToBase64String(ms.ToArray());
    }

    public string Decrypt(string cipherText)
    {
        using var aes = Aes.Create();
        aes.Key = Encoding.UTF8.GetBytes(options.Value.Key);
        aes.IV = Encoding.UTF8.GetBytes(options.Value.IV);

        var decryptor = aes.CreateDecryptor(aes.Key, aes.IV);

        using var ms = new MemoryStream(Convert.FromBase64String(cipherText));
        using var cs = new CryptoStream(ms, decryptor, CryptoStreamMode.Read);
        using var sr = new StreamReader(cs);
        return sr.ReadToEnd();
    }

    public bool TryDecrypt(string cypherText, [NotNullWhen(true)] out string? plainText)
    {
        try
        {
            plainText = Decrypt(cypherText);
            return true;
        }
        catch (Exception)
        {
            plainText = null;
            return false;
        }
    }

}