var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors();
var app = builder.Build();

app.UseCors(p => p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

app.MapGet("/tasks", () => new[] { 
    new { Id = 1, Title = "Connect to Celebal API", Done = true },
    new { Id = 2, Title = "Deploy to Azure", Done = false } 
});

app.Run("http://0.0.0.0:5000");
